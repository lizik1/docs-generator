# QML-тип AppBarSpacer
Fills space [Подробнее...](#details)

## Свойства { #properties }
* [fixedWidth](#fixedWidth-prop) : real

## Подробное описание { #details }
This element is used to control the layout of components in the AppBar. When added to the AppBar,
it takes up the entire available width pushing the components to the sides. If the AppBar has more
than one spacer, all available space will be divided equally between them. However width of component
will be fixed to [AppBarSpacer::fixedWidth](#fixedWidth-prop) when it is not equal to zero.

```qml

    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    Page {
        AppBar {
            AppBarSpacer {}

            AppBarButton {
                text: "Button"
            }
        }
    }
    
```
In the example above, the AppBarSpacer shifts the AppBarButton to the right edge of the AppBar.

## Описание свойств {#описание-свойств} 
```qml { #fixedWidth-prop }
fixedWidth : real
```
This property holds fixed width of spacer. When it is equal to zero - AppBarSpacer will fit available space.