## Свойства { #properties }
* [content](#AppBar-prop) : list<Item> 
* [opened](#AppBar-prop) : bool 
* [iconContainer](#iconContainer-prop)
	* [iconContainer.backgroundColor](#AppBar-prop) : color
	* [iconContainer.radius](#AppBar-prop) : real
	* [iconContainer.imageItem](#AppBar-prop) : Image
	* [iconContainer.textItem](#AppBar-prop) : Text 
* [maximumHeaderWidth](#AppBar-prop) : real 
* [minimumHeaderWidth](#AppBar-prop) : real 
* [background](#AppBar-prop) : bool 
* [monochrome](#AppBar-prop) : bool 
* [divider](#AppBar-prop) : bool 
* [headerText](#AppBar-prop) : string 
* [subHeaderText](#AppBar-prop) : string 
* [headerClickable](#AppBar-prop) : bool

## Сигналы { #signals }
* [headerClicked](#headerClicked-signal)

## Методы { #methods }
* [open](#open-method)
* [close](#close-method)

## Описание свойств { #описание-свойств } 
```qml { #[object Object]-prop }
                content : list<Item>
                ```
This property contains the list of AppBar controls.
```qml { #[object Object]-prop }
                opened : bool
                ```
This property holds whether the AppBar is open.
```qml { #[object Object]-prop }
                iconContainer.backgroundColor : color
                ```
The iconContainer group has several properties to configure special container before header text.
    Size of the container is Theme.iconSizeMedium.

    AppBar::iconContainer.backgroundColor holds background color of iconContainer block. The default value is "transparent".

    AppBar::iconContainer.radius holds radius of the container background. The default value is Theme.iconSizeMedium / 2.

    AppBar::iconContainer.imageItem readonly property holds image item centered on the container.

    AppBar::iconContainer.textItem readonly property holds text item with predefined style centered on the container.
```qml { #[object Object]-prop }
                maximumHeaderWidth : real
                ```
This property holds maximum width of the \l {Header block}. The content  of the  \l {Header block} exceeded the
    limit  will be clipped.
```qml { #[object Object]-prop }
                minimumHeaderWidth : real
                ```
This property holds minimum width of the \l {Header block}. If this property more than zero and the \l {Header block}
    has visible content, the block will not be narrower than this value.
```qml { #[object Object]-prop }
                background : bool
                ```
This property holds whether the AppBar background is enabled. When this property is \c true
    the AppBar background becomes visible.
    The default value is \c false.
```qml { #[object Object]-prop }
                monochrome : bool
                ```
This property holds whether the AppBar background color is monochrome. If this property is \c
    true the AppBar background color becomes monochrome and colored otherwise.
```qml { #[object Object]-prop }
                divider : bool
                ```
This property holds visibility of the AppBar bottom line.

    The default value is \c true.
```qml { #[object Object]-prop }
                headerText : string
                ```
This property holds header text.
```qml { #[object Object]-prop }
                subHeaderText : string
                ```
This property holds subheader text.
```qml { #[object Object]-prop }
                headerClickable : bool
                ```
This property holds whether header block is clickable. When this property is \c true the color of
    header and subheader text become Theme.primary. Default value is \c false.

## Описание сигналов { #описание-сигналов } 
```qml { #[object Object]-signal }
                headerClicked```
)

    This signal emitted when header block has been clicked. This signal is emitted only when
    AppBar::headerClickable is true.

## Описание методов { #описание-методов } 
```qml { #open-prop }
                open
                ```
Shows the AppBar to the user.
```qml { #close-prop }
                close
                ```
Hides the AppBar.