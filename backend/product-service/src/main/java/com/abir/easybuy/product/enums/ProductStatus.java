package com.abir.easybuy.product.enums;

public enum ProductStatus {
	AVAILABLE,       // Product is in stock and can be purchased
    OUT_OF_STOCK,    // Product temporarily unavailable
    DISCONTINUED,    // Product no longer sold
    PREORDER,        // Product can be ordered before release
    BACKORDER		 // Product can be ordered but delivery is delayed

}
