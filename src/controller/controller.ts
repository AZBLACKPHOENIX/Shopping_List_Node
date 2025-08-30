import data from '../db/db.json'

type item={
    id:number;
    name:string;
    quantity:number;
    price:number;
}

let ShoppingList:item[]=[...data.items]

export const getShoppingList=():item[]=>{
    console.clear()
    console.log(data)
    return ShoppingList
}

export const AddShoppingList = (name:string, quantity:number, price:number):item=>{
    const newItem:item ={id: ShoppingList.length+1, name, quantity, price}
    ShoppingList.push(newItem)
    return newItem
}

export const deletedItem = (id: number): boolean => {
    const index = ShoppingList.findIndex(item => item.id === id)
    if (index === -1) return false
    ShoppingList.splice(index, 1)
    return true
}