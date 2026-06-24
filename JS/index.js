function ClickImage(img) {
    let photo = img.src;
    img.src = img.getAttribute('newsrc');
    img.setAttribute('newsrc', photo);
}

