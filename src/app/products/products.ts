import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../services/ProductService';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class Products {

  products: any[] = [];
  userId: any;
  showForm = false;

  // ✅ Track edit mode
  editIndex: number | null = null;

  // ✅ Form model
  newProduct = {
    name: '',
    price: 0,
    quantity: 0
  };


constructor(
  private productService: ProductService,
  private cd: ChangeDetectorRef
) {}

 ngOnInit() {
  this.userId = Number(localStorage.getItem("userId"));
  console.log("UserId:", this.userId);

  // 🔥 Wrap inside setTimeout (forces Angular refresh)
  setTimeout(() => {
    this.loadProducts();
  });
}

 
  loadProducts() {
  this.productService.getProducts(this.userId).subscribe((res: any) => {

    console.log("API RESPONSE:", res);

    this.products = res;

    this.cd.detectChanges(); // 🔥 FORCE UI UPDATE
  });

}

  // ✅ ADD + UPDATE PRODUCT
  addProduct() {

  if (!this.newProduct.name || !this.newProduct.price || !this.newProduct.quantity) {
    Swal.fire('Error', 'Please fill all fields', 'error');
    return;
  }

  if (this.editIndex !== null) {
    const productId = this.products[this.editIndex].id;

    this.productService.updateProduct(productId, this.newProduct)
      .subscribe((res: any) => {

        Swal.fire('Success', res.message, 'success');

        this.loadProducts();
        this.resetForm();
      });

  } else {
    this.productService.addProduct(this.newProduct, this.userId)
      .subscribe((res: any) => {

        Swal.fire('Success', res.message, 'success');

        this.loadProducts();
        this.resetForm();
      });
  }
}

  // ✏️ EDIT
  editProduct(index: number) {
    this.editIndex = index;
    this.newProduct = { ...this.products[index] };
    this.showForm = true;
  }

  deleteProduct(index: number) {

  const productId = this.products[index].id;

  Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    confirmButtonText: 'Yes, delete it!'
  }).then((result) => {

    if (result.isConfirmed) {

      this.productService.deleteProduct(productId)
        .subscribe((res: any) => {

          Swal.fire('Deleted!', res.message, 'success');
          this.loadProducts();
        });
    }
  });
}

  // 🔄 RESET FORM
  resetForm() {
    this.newProduct = {
      name: '',
      price: 0,
      quantity: 0
    };
    this.editIndex = null;
    this.showForm = false;
  }
}