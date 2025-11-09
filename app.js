

let products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 30000, stock: 5, imgUrl: 'https://tse3.mm.bing.net/th/id/OIP._1BiTFhzUWk4zVk-GO-P1gHaEK?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 2, name: "IPhone", category: "Electronics", price: 80000, stock: 10, imgUrl: 'https://tse1.mm.bing.net/th/id/OIP.HlFVZumCmO9aSI_w5x7tIgHaEK?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 3, name: "Shoes", category: "Fashion", price: 1500, stock: 0, imgUrl: 'https://tse2.mm.bing.net/th/id/OIP.mbcbPQ6zcSAu8JNcdipqvwHaF1?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 4, name: "Bag", category: "Fashion", price: 300, stock: 3, imgUrl: 'https://tse1.explicit.bing.net/th/id/OIP.W_Q78aF87xyzYLY3jcUH8QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 5, name: "Watch", category: "Fashion", price: 500, stock: 7, imgUrl: 'https://timeandtidewatches.com/wp-content/uploads/2023/03/skeletonisation_parmigiani_fleurier_tonda_pf_skeleton_rose_gold.jpg' },
    { id: 6, name: "Headphones", category: "Electronics", price: 2000, stock: 15, imgUrl: 'https://tse2.mm.bing.net/th/id/OIP.df-zag1p5ku2KM38pWbfhAHaEO?w=1080&h=617&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 7, name: "Mouse", category: "Electronics", price: 700, stock: 8, imgUrl: 'https://static.vecteezy.com/system/resources/thumbnails/000/876/096/small_2x/black-computer-mouse.jpg' },
    { id: 8, name: "Sunglasses", category: "Fashion", price: 200, stock: 0, imgUrl: 'https://tse4.mm.bing.net/th/id/OIP.i3MsLogmPaljIpsBmwhmPAHaDt?w=1200&h=600&rs=1&pid=ImgDetMain&o=7&rm=3' },
    { id: 9, name: "Tablet", category: "Electronics", price: 40000, stock: 4, imgUrl: 'https://www.fastfixprorepair.com/images/tablet.jpg' },
    { id: 10, name: "Jacket", category: "Fashion", price: 5000, stock: 3, imgUrl: 'https://cdn-image.tracksmith.com/1668356230-fall20-turnover-tight-detail_for_web.png?auto=format,compress&crop=faces&dpr=2&fit=crop&h=512&w=768' },
    { id: 11, name: "Camera", category: "Electronics", price: 20000, stock: 10, imgUrl: 'https://www.adorama.com/alc/wp-content/uploads/2013/06/shutterstock_265767206-825x465.jpg'
    }

];

let productList = document.getElementById("product-list");

function renderProduct(arr) {
    productList.innerHTML = ""
    arr.forEach((product) => {
        let card = document.createElement('div')
        card.classList.add('product-card')
        if (product.stock === 0) card.classList.add('out-of-stock')
        card.innerHTML = `
      <h3>${product.name}</h3>
      <img style="width:300px; border-radius: 10px;" src="${product.imgUrl}">
       <p>Category: ${product.category}</p>
      <p>Price: ${product.price}</p>
      <p>Stock: ${product.stock}</p>
        `
        productList.appendChild(card)
    });
}
renderProduct(products)

let electronicsBtn = document.getElementById('electronics-btn')

electronicsBtn.addEventListener('click', () => {
    let filtered = products.filter((product) => {
        if (product.category === 'Electronics') return product
    })
    renderProduct(filtered)
})

let fashionBtn = document.getElementById('fashion-btn')

fashionBtn.addEventListener('click', () => {
    let filtered = products.filter((product) => {
        if (product.category == 'Fashion') return product
    })
    renderProduct(filtered)
})

let stockBtn = document.getElementById('in-stock-btn')

stockBtn.addEventListener('click', () => {
    let filtered = products.filter((product) => {
        if (product.stock > 0) return product
    })
    renderProduct(filtered)
})


let searchBtn = document.getElementById('search-btn')

searchBtn.addEventListener('click', () => {
    let name = document.getElementById("search-input").value.toLowerCase();
    let found = products.find((product) => {
        if (product.name.toLowerCase() == name) return product
    })
    if (found) {
        renderProduct([found])
    } else {
        productList.innerHTML = "<p>No product found</p>";
    }
})

let discountBtn = document.getElementById('discount-btn')

discountBtn.addEventListener('click', () => {
    productList.innerHTML = ""
    let map = products.map((product) => {
        return { ...product, price: product.price - product.price * 0.10 }
    })
    renderProduct(map)
})

let expensiveBtn = document.getElementById('expensive-btn')

expensiveBtn.addEventListener('click', () => {
    let filtered = products.filter((product) => {
        if(product.price > 2000) return product
    })
    renderProduct(filtered)
})

let cheapBtn = document.getElementById('cheap-btn')

cheapBtn.addEventListener('click', () => {
    let filtered = products.filter((product) => {
        if(product.price < 2000) return product
    })
    renderProduct(filtered)
})