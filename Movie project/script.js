const searchForMovie = () => {
    const input = document.getElementById("i1");
    const filter = input.value.toUpperCase();
    const movieElements = document.querySelectorAll(".firstMovie");
    let found = false;

    movieElements.forEach(movie => {
        const movieName = movie.getAttribute("data-name") || movie.querySelector("h3")?.textContent;
        if (movieName && movieName.toUpperCase().includes(filter)) {
            movie.classList.remove("hidden");
            found = true;
        } else {
            movie.classList.add("hidden");
        }
    });

    const messageId = "noMovieMessage";
    let messageDiv = document.getElementById(messageId);

    if (!found && filter !== "") {
        if (!messageDiv) {
            messageDiv = document.createElement("div");
            messageDiv.id = messageId;
            messageDiv.textContent = "No Movies Found";
            messageDiv.style.fontFamily ='"Open Sans", sans-serif'
            messageDiv.style.marginTop = "20px";
            messageDiv.style.color = "gray";
            messageDiv.style.fontSize = "18px";
            document.querySelector(".moviesDiv").appendChild(messageDiv);
        }
    } else if (messageDiv) {
        messageDiv.remove();
    }

    if (filter === "") {
        movieElements.forEach(movie => movie.classList.remove("hidden"));
    }
};


let cart = document.getElementById('btn1');
let btns = document.querySelectorAll('.viewBtn');
let header = document.querySelector('.cartInfo');
let amountOfProductsInCart = 0;
let itemsHTML = [];

const savedCart = localStorage.getItem('cartProducts');

if (savedCart) {
    itemsHTML = JSON.parse(savedCart);
}

const renderCart = () => {
    header.innerHTML = "";

    const newdiv = document.createElement('div');
    newdiv.style.backgroundColor = 'white';
    newdiv.style.width = '385px';
    newdiv.style.height = '340px';

    let cartItemsHTML = "";
    
    if(itemsHTML.length == 0){
        newdiv.style.height = '350px';
        cartItemsHTML = `<p class="cartMiniInfo">Cart is empty</p>`
    } else{
        itemsHTML.forEach(item => 
            cartItemsHTML += `
                <div class="miniCartImage">
                    <img src="${item.img}" width="150px"/>
                    <div class="miniCartInfo">
                        <p class="cartMiniInfo2">${item.amount} X</p>
                    </div>
                </div>
            <hr>
            `
        )
    }


    newdiv.innerHTML = `
        <div class="minimaincartInfo">
            <div class="mainProductsDiv">
                ${cartItemsHTML}
            </div>
            <p class="cartMiniInfo3"">Clear cart.</p>
            <div class="cartBtnMainDiv">
                <button id="classMiniInfoBtn">View my cart</button>
                <button id="classMiniInfoBtn2">Go to checkout</button>
            </div>
        </div>
    `;
    

    header.appendChild(newdiv);

    const clearBtn = header.querySelector('.cartMiniInfo3');
    clearBtn.addEventListener('click', () => {
        itemsHTML = [];
        totalPrice = 0;

        localStorage.removeItem('cartProducts');
        localStorage.removeItem('totalPrice');

        renderCart();
    });
}

cart.addEventListener('click', renderCart);
cart.addEventListener('click', () => {
    header.style.display = header.style.display === "none" ? "block" : "none";
});

btns.forEach(
        btn => btn.addEventListener('click',() => {
        const productDiv = btn.closest('.firstMovie');
        const img = productDiv.querySelector('.img4').src;

        const productDivalreadyInCart = itemsHTML.find(item => item.img === img);
        if (productDivalreadyInCart) {
            productDivalreadyInCart.amount += 1
        }else{
            itemsHTML.push({img, amount: 1});
        }

        localStorage.setItem('cartProducts', JSON.stringify(itemsHTML));
        renderCart();
}));