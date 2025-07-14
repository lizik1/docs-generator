# QML-тип AppBarSearchField
A text field for entering a text search query. [Подробнее...](#details)

## Свойства { #properties }
* [placeholderText](#placeholderText-prop) : string 
* [context](#context-prop) : string 
* [text](#text-prop) : string 
* [backgroundEnabled](#backgroundEnabled-prop) : bool 
* [minimalWidth](#minimalWidth-prop) : real 
* [preferredWidth](#preferredWidth-prop) : real

## Подробное описание { #details }
The SearchField type displays a single line of editable plain text along with a search icon
and a button that clears the entered text when clicked.

## Описание свойств {#описание-свойств} 
```qml { #placeholderText-prop }
placeholderText : string
```
The text to be displayed when [AppBarSearchField::text](#text-prop) is empty.

**См.также** 
```qml { #context-prop }
context : string
```
This property holds the text that will be displayed in the AppBar context hint block when the component is focused.

```qml { #text-prop }
text : string
```
The displayed text.

**См.также** 
```qml { #backgroundEnabled-prop }
backgroundEnabled : bool
```
This property enables rounded background under the search field component.

```qml { #minimalWidth-prop }
minimalWidth : real
```
This property holds the minimal width of the search field component. The component width can't be lower
than this value.

```qml { #preferredWidth-prop }
preferredWidth : real
```
This property controls the preferred size of the search field. The search field width will be set to
minimal between [AppBarSearchField::preferredWidth](#preferredWidth-prop) and [AppBarSearchField::minimalWidth](#minimalWidth-prop) if
[AppBarSearchField::preferredWidth](#preferredWidth-prop) not equal to zero, otherwise it would fit whole available space in AppBar.