# QML-тип PopupSubMenuItem
Вложенное меню для PopupMenu [Подробнее...](#details)

## Свойства { #properties }
* [text](#text-prop) : string 
* [hint](#hint-prop) : string 
* [icon](#icon-prop) : HighlightImage 
* [headerBackground](#headerBackground-prop) : enumeration

## Подробное описание { #details }
Данный компонент позволяет добавить вложенные меню в PopupMenu. При активации
элемента осуществляется анимированный переход на вложенную страницу меню.
Кол-во вложенных меню ограниченно лишь аппаратными возможностями устройств.

null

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

null