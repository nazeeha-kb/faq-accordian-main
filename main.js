// change the sign
const radio = document.querySelectorAll('input[name="accordian"]');

radio.forEach(r => {
    r.addEventListener('change', () => {
        collapseContent()
        // changes all signs to plus
        revertSign()
        // changes checked sign to minus
        if (r.checked) {
            // checked
            const parent = r.parentElement;
            const content = parent.querySelector(".content")
            expandContent(content)
            changeSign(parent)
        }
        else {
            collapseContent()
        }
    });
});

// radio.forEach(r => {
// })

const expandContent = (content) => {
    content.classList.add("max-h-40");
    content.classList.remove("max-h-0");
}
const collapseContent = () => {
    radio.forEach(r => {
        const parent = r.parentElement;
        const content = parent.querySelector(".content")

        content.classList.add("max-h-0")
        content.classList.remove("max-h-40")

    })
}

const changeSign = (parent) => {
    const sign = parent.querySelector("#sign");
    const signParent = sign.parentElement;

    console.log("sign", sign, "signparent", signParent)

    sign.classList.add("fa-minus");
    sign.classList.remove("fa-plus");
    signParent.classList.remove("bg-purple-bright")
    signParent.classList.add("bg-cust-purple-950")
}

const revertSign = () => {
    radio.forEach(r => {
        const parent = r.parentElement;
        const sign = parent.querySelector("#sign");
        const signParent = sign.parentElement;

        sign.classList.remove("fa-minus");
        sign.classList.add("fa-plus");
        signParent.classList.add("bg-purple-bright")
        signParent.classList.remove("bg-cust-purple-950")
    })
}

// acc-question hover text-color change when not checked