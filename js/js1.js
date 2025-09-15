// SMOOTH SCROLING  -------------------------.>>>>>>> USING LOCKO MOATIVE 
//  GSAP
// SCROLLTRIGGER

// import LocomotiveScroll from 'locomotive-scroll';

const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function firstPageAnimation() {
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInout
    })
        .to(".boundingelem", {
            y: 0,
            ease: Expo.easeInout,
            duration: 2,
            delay: -1,
            stagger: .2
        })

        .from("#herofooter", {
            y: -10,
            opacity: 0,
            duration: 1.5,
            delay: -1,
            ease: Expo.easeInout
        })
}

var timeOut;

function circleSkwes() {
    // define default value

    var xscale = 1;
    var yscale = 1;

    //previous values for global

    var xprev = 0;
    var yprev = 0;

    window.addEventListener('mousemove', function (dets) {
        this.clearTimeout(timeOut);

        xscale = gsap.utils.clamp(.8, 1.2, dets.clientX - xprev)
        yscale = gsap.utils.clamp(.8, 1.2, dets.clientY - yprev)

        xprev = dets.clientX;
        yprev = dets.clientY;

        circleMouseFollower(xscale, yscale);

        timeOut = setTimeout(function () {
            document.querySelector('#minicircle')
                .style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(1,1)`;
        }, 100)
    });
}

function circleMouseFollower(xscale, yscale) {
    window.addEventListener('mousemove', function (dets) {
      
        document.querySelector('#minicircle')
            .style.transform = `translate(${dets.clientX}px, ${dets.clientY}px) scale(${xscale} , ${yscale})`;
    })
}

circleSkwes();
circleMouseFollower();
 firstPageAnimation();

document.querySelectorAll('.elem,.elemlast').forEach(
    function (elem) {

        var rotate = 0;
        var dif = 0;

        elem.addEventListener("mouseleave", function (dets) {
            gsap.to(elem.querySelector("img"), {
                opacity: 0,
                ease: "power3.out",
                duration: 0.5,

            });
        })

        elem.addEventListener("mousemove", function (dets) {
       
        var diff = dets.clientY - elem.getBoundingClientRect().top;
        dif = dets.clientX - rotate;
        rotate = dets.clientX;


        gsap.to(elem.querySelector("img"), {
            opacity: 1,
            
            display: "block",
            ease: "power3.out",
            top: diff,
            duration: 0.3, 
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20, 20, dif * 0.5),
        })
    })
})


