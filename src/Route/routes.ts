import http, { IncomingMessage, ServerResponse } from "http"
import { getShoppingList, AddShoppingList, deletedItem } from "../controller/controller"

export const RoutesManager = (req: IncomingMessage, res: ServerResponse) => {

    if (req.url === "/items" && req.method === "GET") {
        res.writeHead(200, { "content-type": "application/json" })
        res.end(JSON.stringify(getShoppingList()))
    }


    else if (req.method === "GET" && req.url?.startsWith("/items/")) {
        const id = parseInt(req.url.split("/")[2])
        if (isNaN(id)) {
            res.writeHead(400, { "Content-Type": "application/json" })
            res.end(JSON.stringify({ message: "Invalid ID" }))
            return
        }
        const items = getShoppingList()
        const item = items.find(i => i.id === id)
        if (!item) {
            res.writeHead(404, { "Content-Type": "application/json" })
            res.end(JSON.stringify({ message: "Item not found" }))
            return
        }
        res.writeHead(200, { "Content-Type": "application/json" })
        res.end(JSON.stringify(item))
    }


    else if (req.url === "/items" && req.method === "POST") {
        let body = ""
        req.on("data", (chunk) => {
            body += chunk
        })
        req.on("end", () => {
            const { name, quantity, price } = JSON.parse(body)
            const newItem = AddShoppingList(name, quantity, price)
            res.writeHead(201, { "content-type": "application/json" })
            res.end(JSON.stringify(newItem))
        })
    }

  
    else if (req.method === "PUT" && req.url?.startsWith("/items/")) {
        const id = parseInt(req.url.split("/")[2])
        if (isNaN(id)) {
            res.writeHead(400, { "Content-Type": "application/json" })
            res.end(JSON.stringify({ message: "Invalid ID" }))
            return
        }

        let body = ""
        req.on("data", (chunk) => {
            body += chunk
        })
        req.on("end", () => {
            const { name, quantity, price } = JSON.parse(body)
            const items = getShoppingList()
            const index = items.findIndex(i => i.id === id)

            if (index === -1) {
                res.writeHead(404, { "Content-Type": "application/json" })
                res.end(JSON.stringify({ message: "Item not found" }))
                return
            }


            if (name) items[index].name = name
            if (quantity) items[index].quantity = quantity
            if (price) items[index].price = price

            res.writeHead(200, { "Content-Type": "application/json" })
            res.end(JSON.stringify(items[index]))
        })
    }

 
    else if (req.method === "DELETE" && req.url?.startsWith("/items/")) {
        const id = parseInt(req.url.split("/")[2])
        if (isNaN(id)) {
            res.writeHead(400, { "Content-Type": "application/json" })
            res.end(JSON.stringify({ message: "Invalid ID" }))
            return
        }
        const success = deletedItem(id)
        res.writeHead(success ? 200 : 404, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ message: success ? "Deleted successfully" : "Item not found" }))
    }


    else {
        res.writeHead(404, { "Content-Type": "application/json" })
        res.end(JSON.stringify({ message: "Route not found" }))
    }
}
