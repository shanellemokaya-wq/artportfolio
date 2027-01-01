const shopProducts = [
    {id: "more-than-enough",
    title: "More than Enough", 
    image: 'images/pomegranate.jpg',
    ratio:"4:5",
    collection:"oil"
    },
    {id:"beauty-in-chaos",
    title: "Beauty in Chaos",
    image: 'images/flowers.jpg',
    ratio:"5:8",
    collection:"oil"
    },
    {id: "built-and-broken",
        title: "Built and Broken",
    image: 'images/decay.jpg',
    ratio:"9:10",
    collection:"oil"
    },
{id:"sikiliza",
    title: "Sikiliza",
    image: 'images/sikiliza.jpg',
    ratio:"4:5",
collection: "oil"},
    {id: "soulful-catharsis",
        title: "Soulful Catharsis",
    image: 'images/flames.jpg',
    ratio:"3:4",
collection:"oil"},


    {id: "held-too-close",
        title: "Held too Close",
        image: "images/laceflowers.jpg",
        ratio: "A3",
        collection:"gouache"
    },

    {id:"resonance",
        title: "Resonance",
        image: "images/resonance.jpg",
        ratio: "A3",
        collection:"gouache"
    },

    {id:"what-the-water-remembers",
        title: "What the Water Remembers",
        image: "images/water.jpg",
        ratio: "5:6",
        collection:"oil"
    },

    {id: "red-between-the-lines",
        title: "Red Between the Lines",
        image: "images/betweenusboth.jpg",
        ratio: "diptych",
        collection: "diptych"
    }


];
const priceFamilies = {

    oil: {
        paper: {
            small: 35,
            medium: 55,
            large: 85
        },
        canvas: {
            small: 55,
            medium: 90,
            large: 135
        }
    },

    gouache: {
        paper: {
            small: 30,
            medium: 50,
            large: 75
        },
        canvas: {
            small: 50,
            medium: 80,
            large: 120
        }
    },

    diptych: {
        canvas: {
            small: 75,
            medium: 115,
            large: 165
        }
    }

};
const sizeFamilies = {"4:5" : {
    paper: {
        small: "20 x 25 cm",    
        medium: "40 x 50 cm",
        large: "60 x 75 cm"
    },
   canvas: {
            small: "20 × 25 cm",
            medium: "40 × 50 cm",
            large: "60 × 75 cm"
        }
    },

    "5:8": {
        paper: {
            small: "20 × 30 cm",
            medium: "30 × 45 cm",
            large: "50 × 75 cm"
        },
        canvas: {
            small: "20 × 30 cm",
            medium: "30 × 45 cm",
            large: "50 × 75 cm"
        }
    },

    "9:10": {
        paper: {
            small: "25 × 25 cm",
            medium: "40 × 40 cm",
            large: "60 × 60 cm"
        },
        canvas: {
            small: "25 × 25 cm",
            medium: "40 × 40 cm",
            large: "60 × 60 cm"
        }
    },

    "3:4": {
        paper: {
            small: "30 × 40 cm",
            medium: "45 × 60 cm",
            large: "60 × 80 cm"
        },
        canvas: {
            small: "30 × 40 cm",
            medium: "45 × 60 cm",
            large: "60 × 80 cm"
        }
    },

    "A3": {
        paper: {
            small: "21 × 29.7 cm",
            medium: "29.7 × 42 cm",
            large: "59.4 × 84.1 cm"
        },
        canvas: {
            small: "20 × 30 cm",
            medium: "30 × 45 cm",
            large: "50 × 75 cm"
        }
    },
    "5:6" : {
        paper: {small: "20 × 25 cm",
        medium: "40 × 50 cm",
        large: "60 × 75 cm"
    },

    canvas: {
        small: "20 × 25 cm",
        medium: "40 × 50 cm",
        large: "60 × 75 cm"
    }
},

"diptych": {
    canvas: {
        small: "2 × 40 × 30 cm",
        medium: "2 × 60 × 45 cm",
        large: "2 × 80 × 60 cm"
    }
}
};
        
const shopGrid = document.querySelector(".shop-container");
let currentProduct = null;

const cart= [];
const cartCount = document.querySelector('.cart-count');
const addToCartButton = document.querySelector(".add-to-cart");
const cartLink = document.querySelector(".cart-link");
const cartDrawer = document.querySelector(".cart-drawer");
const cartClose = document.querySelector(".cart-close");
const shippingCountry = document.querySelector("#shipping-country");
const checkoutButton = document.querySelector(".checkout-button");
cartLink.addEventListener("click", function (event) {
    event.preventDefault();

    const shopViewer = document.querySelector(".shop-viewer");

    shopViewer.classList.remove("open");
    cartDrawer.classList.add("open");
    document.body.classList.add("cart-open");
});
cartClose.addEventListener("click", function () {
    cartDrawer.classList.remove("open");
    document.body.classList.remove("cart-open");
});


// Keep each card in place until all its images (including both panels) are ready.
async function revealArtwork(card) {
    card.style.visibility = "hidden";
    const images = Array.from(card.querySelectorAll("img"));
    await Promise.all(images.map(async image => {
        try {
            await image.decode();
        } catch {
            if (image.dataset.original && !image.naturalWidth) {
                image.removeAttribute("srcset");
                image.src = image.dataset.original;
                try { await image.decode(); } catch { /* Show the alt text. */ }
            }
        }
    }));
    card.style.visibility = "";
    if (card.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "ease-out" });
    }
}

const previewDimensions = {
    "images/betweenusboth.jpg": [
        5172,
        2047
    ],
    "images/decay.jpg": [
        2598,
        2884
    ],
    "images/flames.jpg": [
        2067,
        2791
    ],
    "images/flowers.jpg": [
        3415,
        5384
    ],
    "images/laceflowers.jpg": [
        4779,
        3352
    ],
    "images/pomegranate.jpg": [
        3250,
        4098
    ],
    "images/resonance.jpg": [
        2753,
        3641
    ],
    "images/sikiliza.jpg": [
        2948,
        4431
    ],
    "images/water.jpg": [
        3705,
        4676
    ]
};

function shopPreview(product) {
    const dimensions = previewDimensions[product.image];
    if (!dimensions) return `<img src="${product.image}" alt="${product.title}">`;
    const [width, height] = dimensions;
    const base = product.image.replace("images/", "images/thumbs/").replace(".jpg", "");
    return `<img src="${base}-1000.webp"
                srcset="${base}-480.webp 480w, ${base}-1000.webp 1000w"
                sizes="(max-width: 600px) 50vw, 34vw"
                width="${width}" height="${height}" style="aspect-ratio: ${width} / ${height}" decoding="async"
                data-original="${product.image}" alt="${product.title}">`;
}

let activeShopImage;
async function showShopArtwork(target, thumbnail, original) {
    const full = new Image();
    activeShopImage = full;
    target.src = thumbnail.currentSrc || thumbnail.src;
    full.src = original;
    try {
        await full.decode();
        if (activeShopImage === full) target.src = original;
    } catch {
        // The already visible thumbnail remains available.
    }
}

if (shopGrid) {

    shopProducts.forEach(function (product) {

        const shopItem = document.createElement("article");

        shopItem.classList.add("shop-item");
        const startingPrice =
    priceFamilies[product.collection].paper?.small
    ?? priceFamilies[product.collection].canvas.small;

        shopItem.innerHTML = `
            ${shopPreview(product)}
            <h2>${product.title}</h2>
            <p class="shop-price">From £${startingPrice}</p>
        `;

        shopGrid.appendChild(shopItem);
        revealArtwork(shopItem);
        shopItem.addEventListener("click", function () {
            currentProduct = product;
            if (currentProduct.ratio !== "diptych") {

    formatSelect.innerHTML = `
        <option value="paper">Fine Art Paper</option>
        <option value="canvas">Canvas</option>
    `;

    formatDescription.textContent =
        "310gsm lightly textured fine art paper, printed with archival pigment inks.";
}
           
            const shopViewer = document.querySelector(".shop-viewer");
            const viewerImage = document.querySelector(".shop-viewer-image img");
            const viewerTitle = document.querySelector(".shop-viewer-title");

            showShopArtwork(viewerImage, shopItem.querySelector("img"), product.image);
            viewerImage.alt = product.title;
            viewerTitle.textContent = product.title;

            shopViewer.classList.add("open");
            updateSizes();
            updatePrice();
        });

    });
 const shopViewer = document.querySelector(".shop-viewer");
    const closeShopViewer = document.querySelector(".shop-viewer-close");

    closeShopViewer.addEventListener("click", function () {
        shopViewer.classList.remove("open");
    });
}
function updateSizes() {

    if (!currentProduct) {
        return;
    }

    if (currentProduct.ratio === "diptych") {

        formatSelect.innerHTML = `
            <option value="canvas">Double Panel Canvas</option>
        `;

        formatDescription.textContent =
            "A two-panel canvas set, preserving the original diptych format.";

        const diptychSizes = sizeFamilies["diptych"].canvas;

        sizeSelect.innerHTML = `
            <option value="small">
                Small — ${diptychSizes.small}
            </option>

            <option value="medium">
                Medium — ${diptychSizes.medium}
            </option>

            <option value="large">
                Large — ${diptychSizes.large}
            </option>
        `;

        return;
    }


    

   
    const ratioSizes = sizeFamilies[currentProduct.ratio];
    const selectedFormat = formatSelect.value;
    const availableSizes = ratioSizes[selectedFormat];


    sizeSelect.innerHTML = `
        <option value="small">
            Small — ${availableSizes.small}
        </option>

        <option value="medium">
            Medium — ${availableSizes.medium}
        </option>

        <option value="large">
            Large — ${availableSizes.large}
        </option>
    `;
}
function updatePrice() {

    if (!currentProduct) {
        return;
    }

    const selectedFormat = formatSelect.value;
    const selectedSize = sizeSelect.value;

    const productPrices = priceFamilies[currentProduct.collection];
    const formatPrices = productPrices[selectedFormat];
    const price = formatPrices[selectedSize];

    const priceDisplay = document.querySelector(".shop-viewer-price");

    priceDisplay.textContent = "£" + price;
}



const formatSelect = document.querySelector("#shop-format")
const formatDescription = document.querySelector(".format-description");
const sizeSelect = document.querySelector("#shop-size");
formatSelect.addEventListener("change", function (){
     if (formatSelect.value === "paper") {
formatDescription.textContent =
            "310gsm lightly textured fine art paper, printed with archival pigment inks.";

      
    } else if (formatSelect.value === "canvas") {

        formatDescription.textContent =
            "Fine art canvas, stretched and ready to hang.";

    }
updateSizes();
updatePrice();
});
sizeSelect.addEventListener("change", function () {
    updatePrice();
});


addToCartButton.addEventListener("click", function () {

    if (!currentProduct) {
        return;
    }

    const selectedFormat = formatSelect.value;
    const selectedSize = sizeSelect.value;

    const productPrices = priceFamilies[currentProduct.collection];
    const price = productPrices[selectedFormat][selectedSize];

    const dimensions =
        sizeFamilies[currentProduct.ratio]?.[selectedFormat]?.[selectedSize];

    const cartItem = {
        id: currentProduct.id,
        title: currentProduct.title,
        image: currentProduct.image,
        format: selectedFormat,
        size: selectedSize,
        dimensions: dimensions,
        price: price
    };

    cart.push(cartItem);

    cartCount.textContent = cart.length;

    renderCart();

    const shopViewer = document.querySelector(".shop-viewer");

    shopViewer.classList.remove("open");
    cartDrawer.classList.add("open");
document.body.classList.add("cart-open");
    console.log(cart);
});


const cartItems = document.querySelector(".cart-items");
const cartSubtotal = document.querySelector(".cart-subtotal");


function renderCart() {

    cartItems.innerHTML = "";
    if (cart.length === 0) {

    cartItems.innerHTML = `
        <p class="empty-cart">Your cart is empty.</p>
    `;

    cartSubtotal.textContent = "Subtotal £0";

    return;
}

    let subtotal = 0;

    cart.forEach(function (item, index) {

        subtotal = subtotal + item.price;

        const cartItemElement = document.createElement("div");
        cartItemElement.classList.add("cart-item");

        cartItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.title}">

            <div class="cart-item-info">

                <h3>${item.title}</h3>

                <p>
                    ${item.format === "paper" ? "Fine Art Paper" : "Canvas"}
                </p>

                <p>
                    ${item.size} — ${item.dimensions}
                </p>

                <p>£${item.price}</p>

                <button class="remove-item" data-index="${index}">
                    Remove
                </button>

            </div>
        `;

        cartItems.appendChild(cartItemElement);
    });

    cartSubtotal.textContent = "Subtotal £" + subtotal;
    const removeButtons = document.querySelectorAll(".remove-item");

removeButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const index = button.dataset.index;

        cart.splice(index, 1);

        cartCount.textContent = cart.length;

        renderCart();
    });

});
}
renderCart();

checkoutButton.addEventListener("click", async function () {

    if (!shippingCountry.value) {
        alert("Please select your shipping country.");
        return;
    }

    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }

    const checkoutItems = cart.map(function (item) {
        return {
            id: item.id,
            format: item.format,
            size: item.size
        };
    });

    checkoutButton.disabled = true;
    checkoutButton.textContent = "Opening checkout...";

    try {

        const response = await fetch(
            "https://shanelleshopcheckout.shanellemokaya.workers.dev/",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    items: checkoutItems,
                    country: shippingCountry.value
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error(data);
            alert("Something went wrong opening checkout.");
            return;
        }

        if (data.url) {
            window.location.href = data.url;
        }

    } catch (error) {

        console.error("Checkout error:", error);
        alert("Something went wrong opening checkout.");

    } finally {

        checkoutButton.disabled = false;
        checkoutButton.textContent = "Checkout";

    }

});
const checkoutParams = new URLSearchParams(window.location.search);
const checkoutStatus = checkoutParams.get("checkout");

if (checkoutStatus === "success") {
    cart.length = 0;
    renderCart();

    alert("Thank you! Your order has been received.");
}

if (checkoutStatus === "cancelled") {
    alert("Checkout cancelled. Your cart is still here.");
}
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".navlinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
}