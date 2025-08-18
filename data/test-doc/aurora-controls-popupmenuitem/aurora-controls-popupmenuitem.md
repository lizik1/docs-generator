# QML-тип PopupMenuItem
Стандартный элемент для PopupMenu [Подробнее...](#details)

## Свойства { #properties }
* [text](#text-prop) : string 
* [hint](#hint-prop) : string 
* [icon](#icon-prop) : HighlightImage 
* [secondaryIcon](#secondaryIcon-prop) : HighlightImage 
* [closeOnClick](#closeOnClick-prop) : bool

## Сигналы { #signals }
* [clicked()](#clicked-method)

## Подробное описание { #details }
Стандартный элемент для PopupMenu. Служит для создания пунктов меню,
имеет два поля для текстового описания и две иконки, которые отображаются
слева и справа внутри компонента.

```qml

    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    Page {
        Button {
            onClicked: popup.open()

            anchors.centerIn: parent
            text: "Show popup"

            PopupMenu {
                id: popup

                PopupMenuItem {
                    text: "Menu Item 1"
                    hint: "First menu item"
                }

                PopupMenuItem {
                    text: "Menu Item 2"
                    hint: "Second menu item"
                }

                PopupMenuItem {
                    text: "Menu Item 3"
                    hint: "Third menu item"
                }
            }
        }
    }
    
```

## Описание свойств {#описание-свойств} 
```qml { #text-prop }
text : string
```
Основной текст
**См.также** [PopupMenuItem::hint](#hint-prop)
```qml { #hint-prop }
hint : string
```
Дополнительный текст. Отображается под основным текстом.
**См.также** [PopupMenuItem::text](#text-prop)
```qml { #icon-prop }
icon : HighlightImage
```
Компонент для размещения иконки слева от текста. Иконка должна
быть размером Theme.iconSizeSmallPlus.

**См.также** [PopupMenuItem::secondaryIcon](#secondaryIcon-prop)
```qml { #secondaryIcon-prop }
secondaryIcon : HighlightImage
```
Компонент для размещения иконки справа от текста. Иконка должна
быть размером Theme.iconSizeSmallPlus.

**См.также** [PopupMenuItem::icon](#icon-prop)
```qml { #closeOnClick-prop }
closeOnClick : bool
```
Если true, то PopupMenu будет закрыт при активации элемента.
Значение по умолчанию: true

## Описание сигналов { #описание-сигналов } 
```qml { #clicked-method }
clicked()
```
Данный сигнал испускается при выборе пункта меню пользователем.