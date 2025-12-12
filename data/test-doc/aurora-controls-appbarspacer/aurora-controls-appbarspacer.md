# QML-тип AppBarSpacer
Fills space [Подробнее...](#details)

## Свойства { #properties }
* [fixedWidth](#fixedWidth-prop) : real

## Подробное описание { #details }
This element is used to control the layout of components in the AppBar. When added to the AppBar,
it takes up the entire available width pushing the components to the sides. If the AppBar has more
than one spacer, all available space will be divided equally between them. However width of component
will be fixed to AppBarSpacer::fixedWidth when it is not equal to zero.

null

## Описание свойств {#описание-свойств} 
```qml { #fixedWidth-prop }
fixedWidth : real
```
This property holds fixed width of spacer. When it is equal to zero - AppBarSpacer will fit available space.