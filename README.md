# Assignment: JavaScript Shipping Calculator

## Objective

Build the core logic for a **Shipping Calculator** using JavaScript.
This assignment evaluates your understanding of:

-   Variable declarations
-   Arithmetic operations
-   Conditional statements (`if`, `else if`, `else`)

You will also practice a **professional development workflow** using Git
by working on a **feature branch** and submitting a **Pull Request
(PR)** for review.

------------------------------------------------------------------------

# Part 1: Repository Setup & Branching

⚠️ Important: Do not write code on the `main` branch. All work must be
done on a feature branch.

## 1. Clone the Repository

Open your terminal and run:

``` bash
git clone <REPOSITORY_URL>
cd <REPOSITORY_NAME>
```

## 2. Create a Feature Branch

Create and switch to a new branch:

``` bash
git checkout -b feature/shipping-logic
```

All your work must happen on this branch.

------------------------------------------------------------------------

# Part 2: The Environment

Inside the project folder you will find two files.

## index.html

-   Loads your JavaScript
-   Do not modify this file
-   Open it in a browser

## app.js

-   This is where you will write your JavaScript code

------------------------------------------------------------------------

## Viewing Output

This assignment has no visual interface.

To view results:

1.  Open `index.html` in your browser
2.  Right-click the page
3.  Click **Inspect**
4.  Open the **Console** tab

Your results will appear using:

``` javascript
console.log()
```

------------------------------------------------------------------------

# Part 3: Implementation Tasks

Write your code in **app.js**.

------------------------------------------------------------------------

## Task 1: Variables and Arithmetic

-   Declare a variable `basePrice` using `let` and assign **50**
-   Declare `weight` and assign **10**
-   Declare `weightRate` and assign **2.5**

Calculate weight cost:

-   Multiply `weight * weightRate`
-   Store result in `totalWeightCost`

Calculate subtotal:

-   Add `basePrice + totalWeightCost`
-   Store result in `subTotal`

Output:

-   Print `subTotal` to the console

------------------------------------------------------------------------

## Task 2: State Variables

Declare:

-   `isExpress = true`
-   `hasDiscount = false`
-   `expressSurcharge = 20`

------------------------------------------------------------------------

## Task 3: Conditional Modifiers

Create:

    let finalTotal = subTotal

### Express Condition

If `isExpress` is true:

Add `expressSurcharge` to `finalTotal`

### Discount Condition

If `hasDiscount` is true:

Subtract **15** from `finalTotal`

Else:

Add **5** (standard processing fee)

Print `finalTotal` to the console.

------------------------------------------------------------------------

## Task 4: Weight Classification

Write an `if / else if / else` block.

If `weight >= 20`

Print:

Heavy Package - Requires Team Lift

If `weight >= 10` AND `< 20`

Print:

Medium Package

Otherwise:

Print:

Light Package

------------------------------------------------------------------------

# Part 4: Version Control & Code Review

After confirming the program works in the console, submit your work.

## Stage and Commit

``` bash
git add app.js
git commit -m "feat: implement shipping calculator logic and conditions"
```

## Push to GitHub

``` bash
git push origin feature/shipping-logic
```

## Create a Pull Request

1.  Go to the repository on GitHub
2.  Click **Compare & pull request**
3.  Ensure:

Base branch: main\
Compare branch: feature/shipping-logic

4.  Add a clear title and description
5.  Click **Create pull request**

## Request Review

Add your instructor as a reviewer.

⚠️ Do not merge until the review is approved.

------------------------------------------------------------------------

# Submission Checklist

-   All tasks completed
-   Code runs without errors
-   Output visible in console
-   Work committed on `feature/shipping-logic`
-   Pull Request created
-   Instructor added as reviewer

------------------------------------------------------------------------

# Expected Learning Outcomes

By completing this assignment you will understand:

-   JavaScript variables
-   Arithmetic calculations
-   Boolean logic
-   Conditional branching
-   Git feature branch workflow
-   Pull Request based code review

Good luck and happy coding.
