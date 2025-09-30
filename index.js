    const slider = document.getElementById('slider');
    const length = document.getElementById('length');

    const result = document.getElementById('result');
    const copyBtn = document.getElementById('dataCopy');
    const copyMsg = document.getElementById('copymsg');

    const uppercaseCheck = document.getElementById('uppercase');
    const lowercaseCheck = document.getElementById('lowercase');
    const numberCheck = document.getElementById('numbers');
    const symbolsCheck = document.getElementById('symbols');


    const indicator = document.getElementById('strength_indicator');
    const genretPassBtn = document.getElementById('generate');

    const allCheckBox = document.querySelectorAll("input[type=checkbox]");

    const symbols = '~!@#$%^&*()_+`-=/.{}[]|":;<>,?/';

    let password = "";
    let passwordLength = 10;
    let checkCount = 0;
    // set strength indicator color to gray


    function sliderHandle() {
        slider.value = passwordLength;
        length.innerText = passwordLength;
    }

    sliderHandle();

    function setIndicator(color) {
        indicator.style.backgroundColor = color;
        indicator.style.boxShadow = `0 0 8px 0 ${color}`;
        indicator.style.transition = "all 0.3s ease" ;
    }

    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min)) + min;
    }

    function generateRandomNumber() {
        return getRandomInt(0, 10);
    }

    function generateLowerCase() {
        return String.fromCharCode(getRandomInt(97, 123));
    }
    function generateUpperCase() {
        return String.fromCharCode(getRandomInt(65, 91));
    }


    function generateSymbol() {
        const randomNum = getRandomInt(0, symbols.length);
        return symbols.charAt(randomNum);
    }


    function strength() {
        let hasUpper = false;
        let hasLower = false;
        let hasNumber = false;
        let hasSymbol = false;

        if (uppercaseCheck.checked) hasUpper = true;
        if (lowercaseCheck.checked) hasLower = true;
        if (numberCheck.checked) hasNumber = true;
        if (symbolsCheck.checked) hasSymbol = true;

        if (hasUpper && hasLower && (hasNumber || hasSymbol) && passwordLength >= 8) {
            setIndicator("#0f0")
        } else if ((hasLower || hasUpper) && (hasNumber || hasSymbol) && passwordLength >= 6) {
            setIndicator("#ff0");
        } else {
            setIndicator("#f00")
        }


    }

    async function copyContent() {
        try {
            await navigator.clipboard.writeText(result.value);
            copyMsg.innerText = "Copied";
        }
        catch (err) {
            copyMsg.innerText = "Failed";
            console.log(err);
        }

        copyMsg.classList.toggle('active');
        
        setTimeout(() => {
            copyMsg.classList.toggle("active");
        }, 2000)
    }


    slider.addEventListener('input', (e) => {
        passwordLength = +e.target.value;
        sliderHandle();
    })

    copyBtn.addEventListener('click', () => {
        if (result.value.trim().length > 0) {
            copyContent();
        }
    })


    function checboxCheckHandler() {
        checkCount = 0;
        allCheckBox.forEach((checkBox) => {
            if (checkBox.checked) {
                checkCount++;
            }
        })

        if (parseInt(length.innerText) < checkCount) {
            passwordLength = checkCount;
            sliderHandle();
        }
    }

    allCheckBox.forEach((checkBox) => {
        checkBox.addEventListener('change', checboxCheckHandler)

    })

    function sufflePass(array){
        for(let i = array.length -1; i>0; i--){
            const j = Math.floor(Math.random() * (i + 1));
            const tamp = array[j];
            array[i] = array[j];
            array[j] = tamp;
        }
        let str = "";
        array.forEach((e) =>{str += e});
        return str;
    }


    genretPassBtn.addEventListener('click', () => {
        if (checkCount <= 0) return;

        if (parseInt(length.innerText) < checkCount) {
            passwordLength = checkCount;
            sliderHandle();
        }

        password = "";


        let arrOfFunc = [];

        if (uppercaseCheck.checked) {
            arrOfFunc.push(generateUpperCase);
        }

        if (lowercaseCheck.checked) {
            arrOfFunc.push(generateLowerCase);
        }

        if (numberCheck.checked) {
            arrOfFunc.push(generateRandomNumber);
        }

        if (symbolsCheck.checked) {
            arrOfFunc.push(generateSymbol);
        }

        for (let i = 0; i < arrOfFunc.length; i++) {
            password += arrOfFunc[i]();
        }


        for (let j = 0; j < passwordLength - arrOfFunc.length; j++){
            let randomIndex = getRandomInt(0, arrOfFunc.length);
            password += arrOfFunc[randomIndex]();
        }

        password = sufflePass(Array.from(password));
        result.value = password;
        strength();
        
    })

