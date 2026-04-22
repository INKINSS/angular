import { Component } from "@angular/core";
import { Product } from "../product";

@Component({
	selector: "ProductList",
	imports: [],
	templateUrl: "./product-list.html",
	styleUrl: "./product-list.css",
})
export class ProductList {
	title = "angularjs";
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
	];
}
