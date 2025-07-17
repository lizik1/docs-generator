# QML-тип PopupSubMenuItem
Вложенное меню для PopupMenu [details](#Подробнее...)

## Свойства { #properties }
* [text](#text-prop) : string 
* [hint](#hint-prop) : string 
* [icon](#icon-prop) : HighlightImage 
* [headerBackground](#headerBackground-prop) : enumeration

## Подробное описание { #details }
Данный компонент позволяет добавить вложенные меню в PopupMenu. При активации
элемента осуществляется анимированный переход на вложенную страницу меню.
Кол-во вложенных меню ограниченно лишь аппаратными возможностями устройств.

```qml

    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    Page {
        Button {
            onClicked: popup.open()

            anchors.centerIn: parent
            text: "popup"

            PopupMenu {
                id: popup

                PopupSubMenuItem {
                    text: "Sub menu: First level"

                    PopupSubMenuItem {
                        text: "Sub menu: Second level"

                        PopupMenuItem { text: "Item 1" }
                        PopupMenuItem { text: "Item 2" }
                        PopupMenuItem { text: "Item 3" }
                    }

                    PopupMenuItem { text: "Item 1" }
                    PopupMenuItem { text: "Item 2" }
                    PopupMenuItem { text: "Item 3" }
                }

                PopupMenuItem { text: "Item 1" }
                PopupMenuItem { text: "Item 2" }
                PopupMenuItem { text: "Item 3" }
            }
        }
    }
    
```

## Описание свойств {#описание-свойств} 
```qml { #text-prop }
text : string
```
Основной текст. Значение данного свойства будет использоваться как заголовок
на странице вложенного меню.

```qml { #hint-prop }
hint : string
```
Дополнительный текст. Отображается под основным текстом.

```qml { #icon-prop }
icon : HighlightImage
```
Компонент для размещения произвольной иконки слева от текста. Иконка должна
быть размером Theme.iconSizeMedium.

```qml { #headerBackground-prop }
headerBackground : enumeration
```
Тип заднего фона заголовка на странице вложенного меню.

\list
\li PopupMenuHeader.NoBackground (default) - без заднего фона
\li PopupMenuHeader.SolidBackground - заливка заднего фона цветом,
сгенерированным из системной темы.
\endlist

**См.также** [PopupMenu::headerBackground](#headerBackground-prop)