# QML-тип PopupMenuCheckableItem
Элемент меню с переключателем. [Подробнее...](#details)

## Свойства { #properties }
* [text](#text-prop) : string 
* [hint](#hint-prop) : string 
* [icon](#icon-prop) : HighlightImage 
* [checked](#checked-prop) : bool 
* [closeOnClick](#closeOnClick-prop) : bool

## Сигналы { #signals }
* [clicked()](#clicked-method)

## Подробное описание { #details }
Состояние переключателя определяется свойством [checked](#checked)

Его можно использовать для набора переключаемых опций внутри меню.

null

## Описание свойств {#описание-свойств} 
```qml { #text-prop }
text : string
```
Основной текст

```qml { #hint-prop }
hint : string
```
Дополнительный текст. Отображается под основным текстом.

```qml { #icon-prop }
icon : HighlightImage
```
Компонент для размещения произвольной иконки слева от текста. Иконка должна
быть размером Theme.iconSizeMedium.

```qml { #checked-prop }
checked : bool
```
Данное свойство отражает состояние переключателя.

**Примечание.** При нажатии на элемент, сначала испускается сигнал [clicked](#clicked)), а затем меняется
состояние [checked](#checked)

**См.также** [PopupMenuCheckableItem::clicked](#clicked-method)
```qml { #closeOnClick-prop }
closeOnClick : bool
```
Если true, то PopupMenu будет закрыто при активации элемента.
Значение по умолчанию: true

## Описание сигналов { #описание-сигналов } 
```qml { #clicked-method }
clicked()
```
Данный сигнал испускается при выборе пункта меню пользователем.

**См.также** [PopupMenuCheckableItem::checked](#checked-prop)