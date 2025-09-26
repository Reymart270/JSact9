function Circles(numCircles) {
    this.numCircles = numCircles;
    this.container = null;
}

Circles.prototype.draw_circles = function (containerId) {
    var container = document.getElementById(containerId);
    this.container = container;

    container.style.position = "relative";
    container.style.width = "100vw";
    container.style.height = "100vh";
    container.style.overflow = "hidden";
    container.style.background = "white"; 
    container.style.margin = "0";
    container.style.padding = "0";

    var self = this;

    setInterval(function () {
        self.spawnCircle();
    }, 200);
};

Circles.prototype.spawnCircle = function () {
    var circle = {
        size: 5,
        maxSize: Math.random() * 150 + 50,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        color: "hsl(" + Math.random() * 360 + ", 80%, 50%)"
    };

    var div = document.createElement("div");
    div.style.width = circle.size + "px";
    div.style.height = circle.size + "px";
    div.style.borderRadius = "50%";
    div.style.background = circle.color;
    div.style.position = "absolute";
    div.style.left = circle.x + "px";
    div.style.top = circle.y + "px";
    div.style.opacity = 0.7;
    this.container.appendChild(div);

    var interval = setInterval(function () {
        circle.size += 2;
        if (circle.size >= circle.maxSize) {
            clearInterval(interval);
            div.remove();
        } else {
            div.style.width = circle.size + "px";
            div.style.height = circle.size + "px";
            div.style.left = (circle.x - circle.size / 2) + "px";
            div.style.top = (circle.y - circle.size / 2) + "px";
            div.style.opacity = 1 - circle.size / circle.maxSize;
        }
    }, 30);
};

window.onload = function() {
    var circles = new Circles(10);
    circles.draw_circles("circle-container");
};
