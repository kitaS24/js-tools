# Readme for Js-tools

Js-tools is a small set of tools to create and style pages with JavaScript.

---


# The Pitch
Js-tools is a lightweight set of tools for creating UI with JavaScript. Layout.js enables you to create different elements for different purposes for your app. With Js-tools you can create custom and complex layouts easily.

# Quick Start

Using this library requires:
1. Bootstrap 5
2. jQuery
3. js-tools-core.js
4. layout.js


Library files are found in `./js-tools/`. To use the library all files listed above should be loaded in the `<head>` of the page in the order listed above.

# Documentation and Examples
This project contains examples in `./examples/`. As well as, a small documentation containing all the classes and styles available in `./doc/`.

### List of Examples
- text.html
- style.html
- forms.html
- js.html
- js_with_classes.html
- video.html

Example:
```
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Document</title>
<link href="thirdparty/bootstrap.min.css" rel="stylesheet">
<script src="thirdparty/bootstrap.bundle.min.js"></script>
<script src="thirdparty/jquery-3.7.1.js"></script>
<script src="js-tools/js-tools-core.js"></script>
<script src="js-tools/bspl.js"></script>
<script src="js-tools/layout.js"></script>
<script src="script.js"></script>

</head>

<body>
</body>
</html>
```

# License
Js-tools is licensed under the MIT License. See `.LICENSE` for more information.