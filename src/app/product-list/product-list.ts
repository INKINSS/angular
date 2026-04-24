import { Component } from "@angular/core";
import { Product } from "../product";
import { ProductDetail } from "../product-detail/product-detail";

@Component({
	standalone: true,
	selector: "ProductList",
	imports: [ProductDetail],
	templateUrl: "./product-list.html",
	styleUrl: "./product-list.css",
})
export class ProductList {
	title = "angularjs";
	selectedProduct: Product | undefined;
	onAdded() {
		alert(`${this.selectedProduct?.name} fue añadido al carrito`);
	}
	products: Product[] = [
		{
			id: 1,
			name: "Notebook",
		},
		{
			id: 2,
			name: "Ipad",
		},
		{
			id: 3,
			name: "Mobile",
		},
		{
			id: 4,
			name: "Desktop",
		},
	];
}
