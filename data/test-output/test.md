# QML-тип AppBar
Styled container for organizing navigation in applications. [Подробнее...](#details)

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

## Подробное описание { #details }
AppBar is a styled component for organizing navigation in applications. AppBar consists of the [Header block](#header-block)
the controls block and the [Context Hint](#context-hint) The header block is optional, to see more: [Header block](#header-block)
The controls block is used to layout AppBar controls (AppBarButton, AppBarSpacer, AppBarSearchField) which can be
added into it. Note that adding other types of controls results in undefined behavior. The [Context Hint](#context-hint)is used
to display hint when the corresponding controls are focused by Pulley gesture.

!["AppBar scheme"](/files/aurora_controls_appbar_scheme.png)

## Context Hint { #context-hint }

Some description can be specified for the AppBar element, which will be displayed when the element is focused by
Pulley gesture. To do this, set the property `context` of the element with the desired description.

The example below demonstrates AppBar containing AppBarButton with a [Context Hint](#context-hint)

```qml

    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    Page {
        AppBar {
            AppBarSpacer {}

            AppBarButton {
                context: "Print document"

                icon.source: "image://theme/icon-m-print"
            }
        }
    }
    
```
When the button is focused by the gesture, a floating rectangle with "Print document" label will be displayed below
the AppBar.

## Controls Positioning { #controls-positioning }

Controls positioning in the AppBar is achieved by using a combination of AppBarSpacer and others interactive controls.
The whole available space inside the AppBar is divided equally between all AppBarSpacer instances. All AppBarSpacers
dynamically change their width, to fill the available space execept AppBarSpacers with defined AppBarSpacer.

!["AppBar spacers examlple"](/files/aurora_controls_appbar_spacers.png)

## Header block { #header-block }

The header block consists of the AppBar, the title and the subtitle. For example, the header block can be
useful for showing title of a page or showing a contact with an avatar. The header block could be clickable and width of
the block could be limited by [AppBar::maximumHeaderWidth](#maximumHeaderWidth-prop) and [AppBar::minimumHeaderWidth](#minimumHeaderWidth-prop).

The example below demonstrates AppBar containing icon, icon background and header text:

```qml

    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    Page {
        AppBar {
            headerText: "Header text"
            iconContainer.background: Theme.rgba(Theme.highlightColor, Theme.opacityHigh)
            iconContainer.imageItem.source: "image://theme/icon-splus-contact"
        }
    }
    
```
!["Header block schematic view"](/files/aurora_controls_appbar_header_block_scheme.png)

## Описание свойств {#описание-свойств} 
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
This property holds maximum width of the [Header block](#header-block) The content  of the  [Header block](#header-block)exceeded the
limit  will be clipped.

**См.также** [AppBar::minimumHeaderWidth](#minimumHeaderWidth-prop)
```qml { #minimumHeaderWidth-prop }
minimumHeaderWidth : real
```
This property holds minimum width of the [Header block](#header-block) If this property more than zero and the [Header block](#header-block)has visible content, the block will not be narrower than this value.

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

## Описание методов {#описание-методов} 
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