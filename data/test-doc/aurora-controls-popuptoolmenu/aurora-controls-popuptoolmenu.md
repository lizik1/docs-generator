# QML-тип PopupToolMenu
Контейнер для создания всплывающих меню со встроенной нижней панелью инструментов. [Подробнее...](#details)

## Свойства { #properties }
* [toolbar](#toolbar-prop)
	* [toolbar.buttons](#toolbar.buttons-prop) : list<PopupToolMenuButton>
	* [toolbar.layout](#toolbar.layout-prop) : enumeration

## Подробное описание { #details }
PopupToolMenu служит для создания всплывающего меню. PopupToolMenu имеет постраничную верстку,
каждая страница может содержать список PopupMenuItem и производных от PopupMenuItem компонентов
([PopupMenuCheckableItem](#popupmenucheckableitem) [PopupSubMenuItem](#popupsubmenuitem), а так же [PopupMenuDividerItem](#popupmenudivideritem) PopupToolMenu имеет
встроенную панель инструментов в нижней части компонента, которую можно заполнить кнопками PopupToolMenuButton.

## Описание свойств {#описание-свойств} 
```qml { #toolbar.buttons-prop }
toolbar.buttons : list<PopupToolMenuButton>
```
Данное свойство содержит список кнопок.

**См.также**