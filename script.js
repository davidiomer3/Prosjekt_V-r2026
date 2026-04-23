const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.top = e.clientY + "px";
    cursor.style.left = e.clientX + "px";
});

const products = document.querySelectorAll(".product");

products.forEach((product) => {
    product.addEventListener("mousemove", (e) => {
        const rect = product.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        product.style.transform = `
      rotateX(${-(y - rect.height / 2) / 20}deg)
      rotateY(${(x - rect.width / 2) / 20}deg)
      scale(1.05)
    `;
    });

    product.addEventListener("mouseleave", () => {
        product.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
});

const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        alert("added to cart");
    });
});