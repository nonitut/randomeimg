document.addEventListener("DOMContentLoaded", function() {

    let swapimg = document.querySelector(".image1");
    let originimg = "./images/img1.png";
    let hoverimg = "./images/img2.png";

    swapimg.addEventListener("mouseenter", function(){
        swapimg.src = hoverimg;
    });

     swapimg.addEventListener("mouseleave", function(){
        swapimg.src = originimg
    });
    


    let arr = [
        "./images/snow1.png", // 0
        "./images/snow2.png", // 1
        "./images/snow3.png", // 2
        "./images/snow4.png", // 3
        "./images/snow5.png", // 4
    ];

        let block = document.querySelector(".move_block");
        let rand, canvasPosition, canvasTop, canvasLeft;


        block.addEventListener("mousemove", function(e) {
    const rand = Math.floor(Math.random() * arr.length);
    const element = arr[rand];

    const canvasPosition = block.getBoundingClientRect();
    const canvasTop = canvasPosition.top;
    const canvasLeft = canvasPosition.left;

    const img = document.createElement("img");
    img.src = element;
    img.style.position = "absolute";
    img.style.left = `${e.clientX - canvasLeft}px`;
    img.style.top = `${e.clientY - canvasTop}px`;
    img.style.width = "100px";
    img.style.height = "100px";

    block.appendChild(img);



            setTimeout(function(){
            img.style.opacity = "0"
            },500);

            setTimeout(function(){
            img.remove()
            }, 1000)
                
        });



    });


