## layout.js

| class       | constructor()           | setStyle() | append() | addElement() |
| ----------- | ----------------------- | ---------- | -------- | ------------ |
| Card        | name,style              | style      | selector | element      |
| Row         | name,style              | style      | selector | element,slot |
| Alert       | name,style,contence     | style      | selector | element      |
| ButtonGroup | name,style,contence     | style      | selector | element      |
| Text        | name,style,contence     | style      | selector | -            |
| Button      | name,style,contence     | style      | selector | -            |
| Checkbox    | name,style,contence     | style      | selector | -            |
| Toggle      | name,style,contence     | style      | selector | -            |
| InputText   | name,style,contence     | style      | selector | -            |
| Image       | name,style,contence     | style      | selector | -            |
| Spinner     | name,style              | style      | selector | -            |
| YSpace      | name,style,height       | style      | selector | -            |
| Br          | name                    | -          | selector | -            |
| Hr          | name,style              | style      | selector | -            |
| Header      | name,style,contence     | style      | selector | -            |
| Header2     | name,style,contence     | style      | selector | -            |
| Header3     | name,style,contence     | style      | selector | -            |
| Header4     | name,style,contence     | style      | selector | -            |
| Header5     | name,style,contence     | style      | selector | -            |
| Header6     | name,style,contence     | style      | selector | -            |
| Select      | name,style,contenceJSON | style      | selector | -            |
| List        | name,style,contenceJSON | style      | selector | -            |
| Table       | name,style,contenceJSON | style      | selector | -            |
"-" - function doesn't exist
### types

| varable name | type                               |                                                                                                                              |
| ------------ | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| name         | string                             |                                                                                                                              |
| style        | json                               |                                                                                                                              |
| contence     | string (EXCEPTION: InputText-json) |                                                                                                                              |
| height       | string                             |                                                                                                                              |
| selector     | string (css selector)              |                                                                                                                              |
| element      | Class                              |                                                                                                                              |
| slot         | int (N)                            |                                                                                                                              |
| contenceJSON | JSON                               | (for Select:`{options:[]}`;for List:`{numbered:true,horizontal:true,flush:true,elements:[]}`;for Table:`{elements:[[],[]]}`) |

