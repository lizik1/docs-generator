## Свойства { #properties }
* [content](#content-prop) : list<Item> 
* [opened](#opened-prop) : bool 
* [iconContainer](#iconContainer-prop)
	* [iconContainer.backgroundColor](#iconContainer.backgroundColor-prop) : color
	* [iconContainer.radius](#iconContainer.radius-prop) : real
	* [iconContainer.imageItem](#iconContainer.imageItem-prop) : Image
	* [iconContainer.textItem](#iconContainer.textItem-prop) : Text 
* [maximumHeaderWidth](#maximumHeaderWidth-prop) : real 
* [minimumHeaderWidth](#minimumHeaderWidth-prop) : real 
* [background](#background-prop) : bool 
* [monochrome](#monochrome-prop) : bool 
* [divider](#divider-prop) : bool 
* [headerText](#headerText-prop) : string 
* [subHeaderText](#subHeaderText-prop) : string 
* [headerClickable](#headerClickable-prop) : bool

## Сигналы { #signals }
* [headerClicked()](#headerClicked-method)

## Методы { #methods }
* [open()](#open-method)
* [close()](#close-method)

## Описание свойств { #описание-свойств } 
```qml { #content-prop }
content : list<Item>
```
This property contains the list of AppBar controls.

```qml { #opened-prop }
opened : bool
```
This property holds whether the AppBar is open.
**См.также** [AppBar::open](#open-method), [AppBar::close](#close-method)

```qml { #iconContainer.backgroundColor-prop }
iconContainer.backgroundColor : color
```
The iconContainer group has several properties to configure special container before header text.
Size of the container is Theme.iconSizeMedium.

[AppBar::iconContainer.backgroundColor](#iconContainer.backgroundColor-prop) holds background color of iconContainer block. The default value is "transparent".

[AppBar::iconContainer.radius](#iconContainer.radius-prop) holds radius of the container background. The default value is Theme.iconSizeMedium / 2.

[AppBar::iconContainer.imageItem](#iconContainer.imageItem-prop) readonly property holds image item centered on the container.

[AppBar::iconContainer.textItem](#iconContainer.textItem-prop) readonly property holds text item with predefined style centered on the container.

```qml { #maximumHeaderWidth-prop }
maximumHeaderWidth : real
```
This property holds maximum width of the \l {Header block}. The content  of the  \l {Header block} exceeded the
limit  will be clipped.
**См.также** [AppBar::minimumHeaderWidth](#minimumHeaderWidth-prop)

```qml { #minimumHeaderWidth-prop }
minimumHeaderWidth : real
```
This property holds minimum width of the \l {Header block}. If this property more than zero and the \l {Header block}
has visible content, the block will not be narrower than this value.
**Примечание.** If [AppBar::headerClickable](#headerClickable-prop) is true then [AppBar::minimumHeaderWidth](#minimumHeaderWidth-prop) could not be less than Theme.iconSizeMedium.
**См.также** [AppBar::maximumHeaderWidth](#maximumHeaderWidth-prop)

```qml { #background-prop }
background : bool
```
This property holds whether the AppBar background is enabled. When this property is `true`
the AppBar background becomes visible.
The default value is `false`.
**См.также** [AppBar::monochrome](#monochrome-prop)

```qml { #monochrome-prop }
monochrome : bool
```
This property holds whether the AppBar background color is monochrome. If this property is `true` the AppBar background color becomes monochrome and colored otherwise.
**Примечание.** This property only takes effect if [AppBar::background](#background-prop) is true.
The default value is `false`.
**См.также** [AppBar::background](#background-prop)

```qml { #divider-prop }
divider : bool
```
This property holds visibility of the AppBar bottom line.

The default value is `true`.

```qml { #headerText-prop }
headerText : string
```
This property holds header text.

```qml { #subHeaderText-prop }
subHeaderText : string
```
This property holds subheader text.

```qml { #headerClickable-prop }
headerClickable : bool
```
This property holds whether header block is clickable. When this property is `true` the color of
header and subheader text become Theme.primary. Default value is `false`.
**См.также** [AppBar::headerClicked](#headerClicked-method)

## Описание сигналов { #описание-сигналов } 
```qml { #headerClicked-method }
headerClicked()
```
This signal emitted when header block has been clicked. This signal is emitted only when
[AppBar::headerClickable](#headerClickable-prop) is true.
**См.также** [AppBar::headerClickable](#headerClickable-prop)

## Описание методов { #описание-методов } 
```qml { #open-method }
open()
```
Shows the AppBar to the user.
**Примечание.** This function has no effect if the AppBar is placed into SplitView with multiple visible pages.
In this case, the Appbar is always open.

```qml { #close-method }
close()
```
Hides the AppBar.
**Примечание.** This function has no effect if the AppBar is placed into SplitView with multiple visible pages.
In this case, the Appbar is always open.