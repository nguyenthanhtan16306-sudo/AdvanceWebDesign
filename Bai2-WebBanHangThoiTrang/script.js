// Dữ liệu sản phẩm mẫu.
const products = [
    {
        name: "Áo khoác bomber dáng rộng",
        code: "NAM-001",
        price: 590000,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
        category: "nam"
    },
    {
        name: "Quần jean denim cổ điển",
        code: "NAM-002",
        price: 498000,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
        category: "nam"
    },
    {
        name: "Áo blazer thanh lịch",
        code: "NAM-003",
        price: 890000,
        image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
        category: "nam"
    },
    {
        name: "Áo thun basic cotton",
        code: "NAM-004",
        price: 250000,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
        category: "nam"
    },
    {
        name: "Đầm hoa nhí nhẹ nhàng",
        code: "NU-001",
        price: 650000,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
        category: "nu"
    },
    {
        name: "Áo khoác nữ thời trang",
        code: "NU-002",
        price: 720000,
        image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
        category: "nu"
    },
    {
        name: "Áo blouse tay bồng",
        code: "NU-003",
        price: 420000,
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=80",
        category: "nu"
    },
    {
        name: "Chân váy dáng dài",
        code: "NU-004",
        price: 480000,
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
        category: "nu"
    }
];

const productList = document.querySelector("#product-list");
const searchInput = document.querySelector("#search-input");
const filterButtons = document.querySelectorAll(".filter-button");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const cartCount = document.querySelector("#cart-count");
const cartButton = document.querySelector(".cart-button");
const orderDialog = document.querySelector("#order-dialog");
const orderMessage = document.querySelector("#order-message");

let selectedCategory = "all";
let cartQuantity = 0;

const priceFormatter = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
});

const categories = [
    { id: "nam", title: "Thời Trang Nam" },
    { id: "nu", title: "Thời Trang Nữ" }
];

// Lọc sản phẩm rồi hiển thị thành từng danh mục.
function renderProducts() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase("vi");
    const filteredProducts = products.filter((product) => {
        const matchesName = product.name.toLocaleLowerCase("vi").includes(searchTerm);
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        return matchesName && matchesCategory;
    });

    productList.innerHTML = "";

    for (const category of categories) {
        const categoryProducts = filteredProducts.filter((product) => product.category === category.id);
        if (categoryProducts.length === 0) continue;

        const section = document.createElement("section");
        section.className = "category-section";
        section.innerHTML = `<h2 class="category-title">${category.title}</h2>`;

        const row = document.createElement("div");
        row.className = "row g-3";

        for (const product of categoryProducts) {
            const column = document.createElement("div");
            column.className = "col-6 col-md-4 col-lg-3";
            column.innerHTML = `
                <article class="card product-card">
                    <div class="product-image-wrap">
                        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
                    </div>
                    <div class="card-body product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-code">Mã: ${product.code}</div>
                        <div class="product-price">${priceFormatter.format(product.price)}</div>
                        <button class="btn btn-primary" type="button" data-code="${product.code}">Đặt mua</button>
                    </div>
                </article>
            `;
            row.append(column);
        }

        section.append(row);
        productList.append(section);
    }

    resultCount.textContent = `${filteredProducts.length} sản phẩm`;
    emptyState.classList.toggle("d-none", filteredProducts.length > 0);
}

// Cập nhật bộ lọc đang chọn.
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category;

        filterButtons.forEach((filterButton) => {
            const isActive = filterButton === button;
            filterButton.classList.toggle("active", isActive);
            filterButton.setAttribute("aria-pressed", String(isActive));
        });

        renderProducts();
    });
});

searchInput.addEventListener("input", renderProducts);

// Tăng số lượng giỏ và xác nhận sản phẩm vừa chọn.
productList.addEventListener("click", (event) => {
    const buyButton = event.target.closest("[data-code]");
    if (!buyButton) return;

    const product = products.find((item) => item.code === buyButton.dataset.code);
    if (!product) return;

    cartQuantity += 1;
    cartCount.textContent = String(cartQuantity);
    cartButton.setAttribute("aria-label", `Giỏ hàng, ${cartQuantity} sản phẩm`);
    orderMessage.textContent = `${product.name} đã được thêm vào giỏ hàng.`;

    if (typeof orderDialog.showModal === "function") {
        orderDialog.showModal();
    } else {
        window.alert(`${product.name} đã được thêm vào giỏ hàng.`);
    }
});

renderProducts();
