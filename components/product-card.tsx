"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart, type Product } from "@/components/cart-context"
import { ShoppingCart, Plus, Minus } from "lucide-react"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { state, dispatch } = useCart()

  const cartItem = state.items.find((item) => item.id === product.id)
  const isInCart = !!cartItem
  const quantity = cartItem?.quantity || 0

  const handleAddToCart = () => {
    dispatch({ type: "ADD_TO_CART", product })
  }

  const handleUpdateQuantity = (newQuantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", productId: product.id, quantity: newQuantity })
  }

  return (
    <Card className="overflow-hidden border-0 shadow-sm bg-white">
      <div className="relative">
        <Image
          src={product.image.desktop || "/placeholder.svg"}
          alt={product.name}
          width={300}
          height={200}
          className="w-full h-48 object-cover rounded-lg"
        />

        <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2">
          {!isInCart ? (
            <Button
              onClick={handleAddToCart}
              className="bg-white text-rose-900 border-2 border-rose-400 hover:bg-rose-50 hover:border-rose-600 rounded-full px-6 py-2 shadow-md"
              variant="outline"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
          ) : (
            <div className="bg-rose-600 text-white rounded-full px-4 py-2 shadow-md flex items-center gap-3">
              <Button
                size="sm"
                variant="ghost"
                className="h-6 w-6 p-0 rounded-full border border-white hover:bg-white hover:text-rose-600"
                onClick={() => handleUpdateQuantity(quantity - 1)}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="font-semibold min-w-[20px] text-center">{quantity}</span>
              <Button
                size="sm"
                variant="ghost"
                className="h-6 w-6 p-0 rounded-full border border-white hover:bg-white hover:text-rose-600"
                onClick={() => handleUpdateQuantity(quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          )}
        </div>
      </div>

      <CardContent className="pt-8 pb-4">
        <p className="text-sm text-rose-400 font-medium mb-1">{product.category}</p>
        <h3 className="font-semibold text-rose-900 mb-2">{product.name}</h3>
        <p className="text-rose-600 font-bold">${product.price.toFixed(2)}</p>
      </CardContent>
    </Card>
  )
}
