import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { Product } from "../product";

@Component({
	selector: "ProductDetail",
	imports: [],
	templateUrl: "./product-detail.html",
	styleUrl: "./product-detail.css",
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetail {
	product = input.required<Product>();
	added = output();
	addToCard() {
		this.added.emit();
	}
}
