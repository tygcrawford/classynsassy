window.onload = () => {
  const email = document.getElementById("booking-email");
  const accordion = document.getElementsByClassName("accordion-header");

  email.addEventListener("click", copy_event);

  Array.from(accordion).forEach((e) => {
    e.addEventListener("click", accordion_event);
  });

  const images = new Array(6).fill(null).map((e) => {
    return fetch("https://picsum.photos/400")
      .then((r) => r.blob())
      .then((b) => URL.createObjectURL(b));
  });
  const carousel = new Carousel(images);
  window.onresize = () => {
    carousel.set_slide();
  };
};

function accordion_event() {
  const accordion_content = this.nextElementSibling;
  const accordion_arrow = this.children[1];

  if (this.parentElement.toggleAttribute("active")) {
    accordion_content.classList.remove("max-h-0", "py-0");
    accordion_content.classList.add("max-h-[1000px]", "py-2");

    accordion_arrow.classList.remove("rotate-90");
    accordion_arrow.classList.add("rotate-0");
  } else {
    accordion_content.classList.add("max-h-0", "py-0");
    accordion_content.classList.remove("max-h-[1000px]", "py-2");

    accordion_arrow.classList.add("rotate-90");
    accordion_arrow.classList.remove("rotate-0");
  }
}

function copy_event() {
  const popup = document.getElementById("copy-popup");

  navigator.clipboard.writeText(this.textContent);

  popup.classList.remove("translate-y-full", "opacity-0");
  popup.classList.add("translate-y-0", "opacity-100");

  setTimeout(() => {
    popup.classList.remove("translate-y-0", "opacity-100");
    popup.classList.add("translate-y-full", "opacity-0");
  }, 1500);
}

class Carousel {
  constructor(images) {
    this.carousel_parent = document.getElementById("carousel");

    this.images = images;

    this.index = 0;
    this.translate = "-translate-x-[0px]";

    this.prev_btn = document.getElementById("carousel-prev-button");
    this.prev_btn.addEventListener("click", () => this.prev_event());

    this.next_btn = document.getElementById("carousel-next-button");
    this.next_btn.addEventListener("click", () => this.next_event());

    this.track = document.getElementById("carousel-track");
    this.create_images();
    this.set_slide();

    this.dots = document.getElementById("carousel-dots");
    this.create_dots();
    this.set_active_dot(this.index);

    this.slideInterval = 3000;
    this.timer = setInterval(() => this.next_slide(), this.slideInterval);
  }

  create_dots() {
    const dot = document.createElement("div");
    dot.className =
      "aspect-square w-2 rounded-full bg-white opacity-30 shadow-sm transition-all";

    for (let i = 0; i < this.images.length; i++) {
      this.dots.appendChild(dot.cloneNode());
    }
  }

  create_images() {
    const image_template = document.createElement("img");
    image_template.crossOrigin = "anonymous";
    image_template.className = "h-full object-cover aspect-square";
    let image;
    this.images.forEach((e) => {
      e.then((url) => {
        image = image_template.cloneNode();
        image.src = url;
        this.track.appendChild(image);
      });
    });
  }

  remove_active_dot(index) {
    const dot = this.dots.children[index];
    dot.classList.remove("opacity-60");
    dot.classList.add("opacity-30");
    dot.toggleAttribute("active");
  }

  set_active_dot(index) {
    const dot = this.dots.children[index];
    dot.classList.add("opacity-60");
    dot.classList.remove("opacity-30");
    dot.toggleAttribute("active");
  }

  prev_event() {
    this.reset_timer();
    this.prev_slide();
  }

  next_event() {
    this.reset_timer();
    this.next_slide();
  }

  reset_timer() {
    clearInterval(this.timer);
    this.timer = setInterval(() => this.next_event(), this.slideInterval);
  }

  prev_slide() {
    this.remove_active_dot(this.index);
    this.index = this.prev_index();
    this.set_active_dot(this.index);

    this.set_slide();
  }

  next_slide() {
    this.remove_active_dot(this.index);
    this.index = this.next_index();
    this.set_active_dot(this.index);

    this.set_slide();
  }

  set_slide() {
    let width = this.carousel_parent.getBoundingClientRect().width;
    this.track.style.transform = `translateX(-${width * this.index}px)`;
  }

  prev_index() {
    return (this.index - 1 + this.images.length) % this.images.length;
  }

  next_index() {
    return (this.index + 1) % this.images.length;
  }
}
