# QML-тип PopupToolMenuButton
Кнопка для панели инструментов [PopupToolMenu](#popuptoolmenu) [Подробнее...](#details)

## Свойства { #properties }
* [icon](#icon-prop) : HighlightImage 
* [closeOnClick](#closeOnClick-prop) : bool

## Сигналы { #signals }
* [clicked()](#clicked-method)

## Подробное описание { #details }
Данный компонент служит для создания кнопок на панели инструментов PopupToolMenu

## Описание свойств {#описание-свойств} 
```qml { #icon-prop }
icon : HighlightImage
```
Данное свойство содержит иконку. Размер иконки должен быть Theme.iconSizeSmallPlus

```qml { #closeOnClick-prop }
closeOnClick : bool
```
Если true, то PopupToolMenu будет закрыто при активации элемента.
Значение по умолчанию: true

## Описание сигналов { #описание-сигналов } 
```qml { #clicked-method }
clicked()
```
Данный сигнал испускается если нажать на кнопку на панели инструментов.