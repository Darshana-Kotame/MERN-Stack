
function printSquare(n) {
    console.log("\nTask 1: Square of Asterisks");

    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n; j++) {
            row += "* ";
        }

        console.log(row);
    }
}

function printTriangle(n) {
    console.log("\nTask 2: Right-Angled Triangle");

    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= i; j++) {
            row += "* ";
        }

        console.log(row);
    }
}

function printInvertedTriangle(n) {
    console.log("\nTask 3: Inverted Right-Angled Triangle");

    for (let i = n; i >= 1; i--) {
        let row = "";

        for (let j = 1; j <= i; j++) {
            row += "* ";
        }

        console.log(row);
    }
}

function printPyramid(n) {
    console.log("\nTask 4: Pyramid");

    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }

        for (let j = 1; j <= i; j++) {
            row += "* ";
        }

        console.log(row);
    }
}

function printDiamond(n) {
    console.log("\nTask 5: Diamond");

    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            row += "* ";
        }

        console.log(row);
    }

    for (let i = n - 1; i >= 1; i--) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            row += "* ";
        }

        console.log(row);
    }
}

function printNumberPyramid(n) {
    console.log("\nTask 6: Number Pyramid");

    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }

        for (let j = 1; j <= i; j++) {
            row += i + " ";
        }

        console.log(row);
    }
}

function printPascalsTriangle(n) {
    console.log("\nTask 7: Pascal's Triangle");

    for (let i = 0; i < n; i++) {
        let row = "";
        let num = 1;

        for (let j = 0; j <= i; j++) {
            row += num + " ";
            num = num * (i - j) / (j + 1);
        }

        console.log(" ".repeat(n - i) + row);
    }
}

function printHollowSquare(n) {
    console.log("\nTask 8: Hollow Square");

    for (let i = 1; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n; j++) {
            if (i === 1 || i === n || j === 1 || j === n) {
                row += "* ";
            }
            else {
                row += "  ";
            }
        }

        console.log(row);
    }
}

function printHourglass(n) {
    console.log("\nTask 9: Hourglass Pattern");

    for (let i = n; i >= 1; i--) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            row += "*";
        }

        console.log(row);
    }

    for (let i = 2; i <= n; i++) {
        let row = "";

        for (let j = 1; j <= n - i; j++) {
            row += " ";
        }

        for (let j = 1; j <= 2 * i - 1; j++) {
            row += "*";
        }

        console.log(row);
    }
}

function printZigZag(n) {
    console.log("\nTask 10: Zig-Zag Pattern");

    for (let i = 0; i < n; i++) {
        let row = "";

        for (let j = 0; j < 2 * n - 1; j++) {
            let pos = Math.abs((j % (2 * (n - 1))) - (n - 1));

            if (i === pos) {
                row += "* ";
            }
            else {
                row += "  ";
            }
        }

        console.log(row);
    }
}



    printSquare(5);
    printTriangle(5);
    printInvertedTriangle(5);
    printPyramid(5);
    printDiamond(5);
    printNumberPyramid(5);
    printPascalsTriangle(5);
    printHollowSquare(5);
    printHourglass(5);
    printZigZag(5);