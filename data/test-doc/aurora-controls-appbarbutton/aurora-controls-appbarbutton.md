# QML-тип AppBarButton
Button component for using in AppBar. [details](#Подробнее...)

## Свойства { #properties }
* [down](#down-prop) : bool 
* [context](#context-prop) : string 
* [text](#text-prop) : string 
* [color](#color-prop) : color 
* [highlightColor](#highlightColor-prop) : color 
* [icon](#icon-prop) : Icon 
* [preferredWidth](#preferredWidth-prop) : real 
* [layoutDirection](#layoutDirection-prop) : enumeration

## Подробное описание { #details }
Button component does not have a background, and can have a label or/and an icon.
It has all MouseArea properties and methods and supports Silica.Pallete.

## Описание свойств {#описание-свойств} 
```qml { #down-prop }
down : bool
```
This property is true while the button is pressed, and the touch position remains within the
button area.

**См.также** 
```qml { #context-prop }
context : string
```
This property holds the text that will be displayed in the AppBar context hint block when the component is focused.

```qml { #text-prop }
text : string
```
The text of the label shown on the button.

```qml { #color-prop }
color : color
```
This property controls the color of the related text and icon.

```qml { #highlightColor-prop }
highlightColor : color
```
This property controls the color of the related text and icon when button is pressed or selected by
the Pulley gesture.

```qml { #icon-prop }
icon : Icon
```
The icon shown within button. Typically used to set the path to the icon.

```qml { #preferredWidth-prop }
preferredWidth : real
```
This property controls the preferred size of the button. Default size is Theme.iconSizeMedium

If a text or a text with an icon does not fit into the requested button size, the button width
will be increased to contain the text.

```qml { #layoutDirection-prop }
layoutDirection : enumeration
```
This property controls the position of the text and
the icon into the button relative to each other.

\list
\li Qt.LeftToRight (default) - The icon goes first.
The text is located to the right of the icon.
\li Qt.RightToLeft - Mirroring items relative to the default.
The icon is located to the right of the text.
\endlist