# Documentation for element styles

|              | values               | value description                                                                         | note                                |
| ------------ | -------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------- |
| .size        | 0-5                  | BS5:["container-sm","container-md","container-lg","container-xl","container-xxl","w-100"] | **container size**                  |
| .background  |                      | color string(BS5) / hex string(css)                                                       | **background color**                |
| .text        |                      | color string(BS5) / hex string(css)                                                       | **text color**                      |
| .border      |                      | int/undefined                                                                             | **border width**                    |
| .bordercolor |                      | BS5 color                                                                                 | **border color**                    |
| .rounded     |                      | int/undefined/"pill"                                                                      | **border roundness level**          |
| .textalign   | undefined/"center"   | undefined/string                                                                          | text align                          |
| .striped     | true/false/undefined | bool                                                                                      | makes **tables** striped            |
| .border      | true/false/undefined | bool                                                                                      | adds all borders to a **table**     |
| .hover       | true/false/undefined | bool                                                                                      | highlights row. Works with**table** |
| .select      | true/false/undefined | bool                                                                                      | highlights first row of a **table** |



## Class Specific

| class    |                   | value   | note                               |
| -------- | ----------------- | ------- | ---------------------------------- |
| Row      | .element.padding  | boolean | adds padding if true               |
| Checkbox | .element.disabled | boolean | disabled element                   |
| Toggle   | .element.disabled | boolean | disabled element                   |
| Alert    | .element.dismiss  | boolean | enable dismissable                 |
| Progress | .element.striped  | boolean | makes the bar striped and animated |
