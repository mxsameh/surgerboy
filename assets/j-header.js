const $nav_items = document.querySelectorAll(".h_l, .h_n-item");
const $menu_btn = document.querySelector("#menu-icon");
const $menu_drawer = document.querySelector("#menu-drawer");
const $menu_close = document.querySelector("#menu-drawer-close");

const $drawer_item_with_dropdown = document.querySelectorAll(
  "#menu-drawer .has-dd"
);


// DESKTOP NAV DROPDOWNS
$nav_items.forEach(($item) => {
  const $item_link = $item.querySelector("a");

  $item_link?.addEventListener("click", (e) => {
    const href = $item_link.getAttribute("href");

    if (href !== "#") return;

    e.preventDefault();
    $item.classList.toggle("active");
  });

  const $close_btn = $item.querySelector("button");

  $close_btn?.addEventListener("click", () => {
    $item.classList.remove("active");
  });
});


// MOBILE MENU OPEN
function openMenu() {
  if (!$menu_drawer) return;

  $menu_drawer.classList.remove("d-n");
  $menu_btn?.classList.add("open");
  document.body.classList.add("s-s");
}


// MOBILE MENU CLOSE
function closeMenu() {
  if (!$menu_drawer) return;

  $menu_drawer.classList.add("d-n");
  $menu_btn?.classList.remove("open");
  document.body.classList.remove("s-s");
}


// HAMBURGER
$menu_btn?.addEventListener("click", () => {
  if ($menu_drawer.classList.contains("d-n")) {
    openMenu();
  } else {
    closeMenu();
  }
});


// X BUTTON
$menu_close?.addEventListener("click", () => {
  closeMenu();
});


// MOBILE DRAWER DROPDOWNS
$drawer_item_with_dropdown.forEach(($item) => {
  const $dd_btn = $item.querySelector("button");
  const $dd_list = $item.querySelector("ul");
  const $dd = $item.querySelector(".d_dd");

  $dd_btn?.addEventListener("click", () => {
    $item.classList.toggle("opened");

    if ($item.classList.contains("opened")) {
      const dd_list_height = $dd_list.offsetHeight;
      $dd.style.height = dd_list_height + "px";
    } else {
      $dd.style.height = "0px";
    }
  });
});