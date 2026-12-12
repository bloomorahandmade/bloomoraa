
const instagram = "https://www.instagram.com/bloom.ora26/";

const gallery = document.getElementById("productGrid");

const repoAPI =
  "https://api.github.com/repos/bloomorahandmade/bloomoraa/contents/assets";

// EDIT YOUR PRODUCT DETAILS HERE
const productDetails = {
  "assets/Bloomora Plush Flower Keychains.png": {
    name: "Floral Heart",
    price: "₹80"
  },

  "IMG_3691.jpg.jpeg": {
    name: "Cherry",
    price: "₹130"
  },

  "IMG_20261102_010046.jpg.jpeg": {
    name: "Heart",
    price: "₹70"
  },

  "888014295_1003682002061202_5259967579677912252_n_edited.jpg": {
    name: "Bloom",
    price: "₹100"
  },

  "product5.jpg": {
    name: "Pastel Garden",
    price: "₹130"
  },

  "product6.jpg": {
    name: "Butterfly Charm",
    price: "₹130"
  },

  "product7.jpg": {
    name: "Tulip Bouquet",
    price: "₹130"
  },

  "product8.jpg": {
    name: "Daisy Charm",
    price: "₹80"
  }
};

async function loadProducts() {
  if (!gallery) {
    console.error("productGrid was not found in index.html");
    return;
  }

  try {
    const response = await fetch(repoAPI);

    if (!response.ok) {
      throw new Error("Could not access GitHub photos.");
    }

    const files = await response.json();

    const photos = files
      .filter(file =>
        file.type === "file" &&
        /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(file.name) &&
        file.name.toLowerCase() !== "about.jpg" &&
        file.name.toLowerCase() !== "bloomora-banner.jpg"
      )
      .sort((a, b) => a.name.localeCompare(b.name));

    gallery.innerHTML = "";

    if (photos.length === 0) {
      gallery.innerHTML = "<p>Our little creations are coming soon! ♡</p>";
      return;
    }

    photos.forEach(photo => {
      const item = document.createElement("div");
      item.className = "product";

      const details = productDetails[photo.name] || {
        name: "Handmade Creation",
        price: "DM for price"
      };

      const img = document.createElement("img");
      img.src = photo.download_url;
      img.alt = details.name;
      img.loading = "lazy";

      const name = document.createElement("h3");
      name.className = "product-name";
      name.textContent = details.name;

      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = details.price;

      const link = document.createElement("a");
      link.className = "button";
      link.href = instagram;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "DM US TO KNOW THE PRICE ↗";

      img.onerror = () => {
        console.error("Image failed:", photo.name);
        item.remove();
      };

      item.appendChild(img);
      item.appendChild(name);
      item.appendChild(price);
      item.appendChild(link);

      gallery.appendChild(item);
    });

  } catch (error) {
    console.error(error);
    gallery.innerHTML =
      "<p>Photos could not load. Please try again later. ♡</p>";
  }
}

loadProducts();

