/* ==========================================
   CHARACTER DOSSIER
========================================== */


/* ==========================================
   IMAGE UPLOAD
========================================== */

const imageUpload =
    document.getElementById("imageUpload");

const characterImage =
    document.getElementById("characterImage");

const generatedImage =
    document.getElementById("generatedImage");

const photoPlaceholder =
    document.getElementById("photoPlaceholder");

const removeImage =
    document.getElementById("removeImage");


imageUpload.addEventListener(
    "change",
    function () {

        const file = this.files[0];

        if (!file) return;


        const reader =
            new FileReader();


        reader.onload =
            function (event) {

                const image =
                    event.target.result;


                characterImage.src =
                    image;

                generatedImage.src =
                    image;


                characterImage.style.display =
                    "block";

                generatedImage.style.display =
                    "block";

                photoPlaceholder.style.display =
                    "none";

            };


        reader.readAsDataURL(file);

    }
);


/* REMOVE IMAGE */

removeImage.addEventListener(
    "click",
    function () {

        imageUpload.value = "";

        characterImage.src = "";

        generatedImage.src = "";


        characterImage.style.display =
            "none";

        generatedImage.style.display =
            "none";

        photoPlaceholder.style.display =
            "block";

    }
);



/* ==========================================
   CHAOS STATS
========================================== */

const stats = [

    "sanity",
    "morality",
    "patience",
    "charisma",
    "violence",
    "delusion"

];


stats.forEach(
    function (stat) {

        const slider =
            document.getElementById(
                stat
            );

        const value =
            document.getElementById(
                stat + "Value"
            );


        function updateStat() {

            const percentage =
                (
                    (slider.value - slider.min) /
                    (slider.max - slider.min)
                ) * 100;


            value.textContent =
                slider.value + "%";


            slider.style.setProperty(
                "--progress",
                percentage + "%"
            );

        }


        updateStat();


        slider.addEventListener(
            "input",
            updateStat
        );

    }
);



/* ==========================================
   THREAT LEVEL
========================================== */

const threatSlider =
    document.getElementById(
        "threatLevel"
    );

const threatValue =
    document.getElementById(
        "threatValue"
    );

const generatedThreat =
    document.getElementById(
        "generatedThreat"
    );


function updateThreat() {

    const percentage =
        (
            (threatSlider.value -
                threatSlider.min) /
            (threatSlider.max -
                threatSlider.min)
        ) * 100;


    threatValue.textContent =
        threatSlider.value + "%";


    generatedThreat.textContent =
        threatSlider.value + "%";


    threatSlider.style.setProperty(
        "--progress",
        percentage + "%"
    );

}


updateThreat();


threatSlider.addEventListener(
    "input",
    updateThreat
);



/* ==========================================
   GENERATE DOSSIER
========================================== */

const generateButton =
    document.getElementById(
        "generateButton"
    );

const generatedCard =
    document.getElementById(
        "generatedCard"
    );


generateButton.addEventListener(
    "click",
    function () {


        const name =
            document.getElementById(
                "name"
            ).value;

        const alias =
            document.getElementById(
                "alias"
            ).value;

        const age =
            document.getElementById(
                "age"
            ).value;

        const species =
            document.getElementById(
                "species"
            ).value;

        const alignment =
            document.getElementById(
                "alignment"
            ).value;

        const quote =
            document.getElementById(
                "quote"
            ).value;


        document.getElementById(
            "generatedName"
        ).textContent =
            name ||
            "UNKNOWN CHARACTER";


        document.getElementById(
            "generatedAlias"
        ).textContent =
            alias ||
            "NO ALIAS";


        document.getElementById(
            "generatedAge"
        ).textContent =
            age ||
            "—";


        document.getElementById(
            "generatedSpecies"
        ).textContent =
            species ||
            "—";


        document.getElementById(
            "generatedAlignment"
        ).textContent =
            alignment ||
            "—";


        generatedThreat.textContent =
            threatSlider.value + "%";


        document.getElementById(
            "generatedQuote"
        ).textContent =
            quote
                ? `"${quote}"`
                : `"..."`;


        generatedCard.classList.add(
            "show"
        );


        generatedCard.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }
);



/* ==========================================
   RESET
========================================== */

const resetButton =
    document.getElementById(
        "resetButton"
    );


resetButton.addEventListener(
    "click",
    function () {


        const confirmed =
            confirm(
                "Reset the entire character sheet?"
            );


        if (!confirmed) return;


        /* CLEAR TEXT */

        document
            .querySelectorAll(
                "input[type='text'], input[type='number'], textarea"
            )
            .forEach(
                function (input) {

                    input.value = "";

                }
            );


        /* RESET SELECTS */

        document
            .querySelectorAll("select")
            .forEach(
                function (select) {

                    select.selectedIndex = 0;

                }
            );


        /* RESET CHECKBOXES */

        document
            .querySelectorAll(
                "input[type='checkbox']"
            )
            .forEach(
                function (checkbox) {

                    checkbox.checked = false;

                }
            );


        /* DEFAULT STATS */

        const defaults = {

            sanity: 70,

            morality: 40,

            patience: 20,

            charisma: 90,

            violence: 60,

            delusion: 100

        };


        stats.forEach(
            function (stat) {

                const slider =
                    document.getElementById(
                        stat
                    );

                slider.value =
                    defaults[stat];


                const value =
                    document.getElementById(
                        stat + "Value"
                    );

                value.textContent =
                    defaults[stat] + "%";


                slider.style.setProperty(
                    "--progress",
                    defaults[stat] + "%"
                );

            }
        );


        /* RESET THREAT */

        threatSlider.value = 50;

        threatValue.textContent =
            "50%";

        generatedThreat.textContent =
            "50%";

        threatSlider.style.setProperty(
            "--progress",
            "50%"
        );


        /* RESET IMAGE */

        imageUpload.value = "";

        characterImage.src = "";

        generatedImage.src = "";


        characterImage.style.display =
            "none";

        generatedImage.style.display =
            "none";

        photoPlaceholder.style.display =
            "block";


        /* HIDE GENERATED CARD */

        generatedCard.classList.remove(
            "show"
        );

    }
);




/* ==========================================
   PRINT FINISHED CHARACTER DOSSIER
========================================== */

const printButton =
    document.getElementById("printButton");


let printModeActive = false;


printButton.addEventListener(
    "click",
    function () {

        createPrintVersion();

        printModeActive = true;

        window.print();

    }
);


/* ==========================================
   CREATE PRINT VERSION
========================================== */

function createPrintVersion() {

    /*
        Convert text inputs
        into readable text
    */

    document
        .querySelectorAll(
            ".card input[type='text'], " +
            ".card input[type='number'], " +
            ".card textarea"
        )
        .forEach(function (input) {

            if (input.dataset.printCreated)
                return;


            const value =
                input.value.trim();


            const display =
                document.createElement("div");


            display.className =
                "print-value";


            display.textContent =
                value || "—";


            input.dataset.originalDisplay =
                input.style.display;


            input.style.display =
                "none";


            input.parentNode.insertBefore(
                display,
                input
            );


            input.dataset.printCreated =
                "true";

        });


    /*
        Convert SELECTS
        into readable text
    */

    document
        .querySelectorAll(
            ".card select"
        )
        .forEach(function (select) {

            if (select.dataset.printCreated)
                return;


            const display =
                document.createElement("div");


            display.className =
                "print-value";


            display.textContent =
                select.value || "—";


            select.dataset.originalDisplay =
                select.style.display;


            select.style.display =
                "none";


            select.parentNode.insertBefore(
                display,
                select
            );


            select.dataset.printCreated =
                "true";

        });


    /*
        Convert checkboxes into
        visual YES / NO markers
    */

    document
        .querySelectorAll(
            ".check"
        )
        .forEach(function (check) {

            const checkbox =
                check.querySelector(
                    "input[type='checkbox']"
                );


            if (!checkbox)
                return;


            if (check.dataset.printCreated)
                return;


            const printCheck =
                document.createElement("span");


            printCheck.className =
                "print-check";


            printCheck.textContent =
                checkbox.checked
                    ? "✓"
                    : "○";


            checkbox.style.display =
                "none";


            check.insertBefore(
                printCheck,
                check.firstChild
            );


            check.dataset.printCreated =
                "true";

        });


    /*
        Make sure the generated
        dossier contains the latest data
    */

    generateButton.click();

}


/* ==========================================
   RESTORE ORIGINAL FORM AFTER PRINT
========================================== */

window.addEventListener(
    "afterprint",
    function () {

        restorePrintVersion();

    }
);


function restorePrintVersion() {

    if (!printModeActive)
        return;


    document
        .querySelectorAll(
            ".print-value"
        )
        .forEach(function (element) {

            element.remove();

        });


    document
        .querySelectorAll(
            "[data-print-created]"
        )
        .forEach(function (element) {

            if (
                element.tagName === "INPUT" ||
                element.tagName === "TEXTAREA" ||
                element.tagName === "SELECT"
            ) {

                element.style.display =
                    element.dataset.originalDisplay || "";

            }

            delete element.dataset.printCreated;

        });


    document
        .querySelectorAll(
            ".print-check"
        )
        .forEach(function (element) {

            element.remove();

        });


    document
        .querySelectorAll(
            ".check"
        )
        .forEach(function (check) {

            delete check.dataset.printCreated;

        });


    printModeActive = false;

}
