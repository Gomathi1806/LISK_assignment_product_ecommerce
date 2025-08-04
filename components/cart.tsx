"use client"

import { useCart } from "@/components/cart-context"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"
import { X, ShoppingCart } from "lucide-react"
import Image from "next/image"

interface CartProps {
  isOpen: boolean
  onClose: () => void
}

export function Cart({ isOpen, onClose }: CartProps) {
  const { state, dispatch } = useCart()

  const handleRemoveItem = (productId: number) => {
    dispatch({ type: "REMOVE_FROM_CART", productId })
  }

  const handleClearCart = () => {
    dispatch({ type: "CLEAR_CART" })
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-rose-900 text-xl font-bold">Your Cart ({state.items.length})</SheetTitle>
        </SheetHeader>

        <div className="mt-6 flex-1 overflow-y-auto">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12">
              <ShoppingCart className="h-16 w-16 text-rose-200 mb-4" />
              <p className="text-rose-400 text-center">Your cart is empty</p>
              <p className="text-rose-300 text-sm text-center mt-2">Add some delicious desserts to get started!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <div key={item.id} className="flex items-center gap-3 p-3 bg-rose-50 rounded-lg">
                  <Image
                    src={item.image.thumbnail || "/placeholder.svg"}
                    alt={item.name}
                    width={50}
                    height={50}
                    className="rounded-md object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-rose-900 truncate">{item.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-rose-600 font-semibold">{item.quantity}x</span>
                      <span className="text-rose-400">@ ${item.price.toFixed(2)}</span>
                      <span className="text-rose-600 font-semibold ml-auto">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleRemoveItem(item.id)}
                    className="text-rose-400 hover:text-rose-600 hover:bg-rose-100 rounded-full h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              <Separator className="my-4" />

              <div className="flex justify-between items-center text-lg font-bold text-rose-900">
                <span>Order Total</span>
                <span>${state.total.toFixed(2)}</span>
              </div>

              <div className="space-y-3 mt-6">
                <Button className="w-full bg-rose-600 hover:bg-rose-700 text-white rounded-full py-3" size="lg">
                  Start New Order
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-rose-300 text-rose-600 hover:bg-rose-50 rounded-full bg-transparent"
                  onClick={handleClearCart}
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}
