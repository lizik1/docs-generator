# QML-тип PopupMenu
Контейнер для создания всплывающих меню в приложении. [details](#Подробнее...)

## Свойства { #properties }
* [preferredWidth](#preferredWidth-prop) : qreal 
* [preferredHeight](#preferredHeight-prop) : qreal 
* [implicitWidth](#implicitWidth-prop) : qreal 
* [implicitHeight](#implicitHeight-prop) : qreal 
* [contentWidth](#contentWidth-prop) : qreal 
* [contentHeight](#contentHeight-prop) : qreal 
* [progress](#progress-prop) : qreal 
* [opened](#opened-prop) : bool 
* [contentItem](#contentItem-prop) : Item 
* [backgroundItem](#backgroundItem-prop) : Item 
* [items](#items-prop) : list<Item> 
* [headerText](#headerText-prop) : string 
* [headerBackground](#headerBackground-prop) : enumeration

## Сигналы { #signals }
* [aboutToHide()](#aboutToHide-method)
* [closed()](#closed-method)
* [aboutToShow()](#aboutToShow-method)
* [opened](#opened-prop)

## Подробное описание { #details }
PopupMenu служит для создания всплывающего меню. PopupMenu имеет постраничную верстку,
каждая страница может содержать список PopupMenuItem и производных от PopupMenuItem компонентов
([PopupMenuCheckableItem](#popupmenucheckableitem) [PopupSubMenuItem](#popupsubmenuitem), а так же [PopupMenuDividerItem](#popupmenudivideritem)

## Описание свойств {#описание-свойств} 
```qml { #preferredWidth-prop }
preferredWidth : qreal
```
Данное свойство содержит предпочитаемую ширину PopupMenu.

**См.также** [PopupMenu::implicitWidth](#implicitWidth-prop), [PopupMenu::contentWidth](#contentWidth-prop)
```qml { #preferredHeight-prop }
preferredHeight : qreal
```
Данное свойство содержит предпочитаемую высоту PopupMenu.

**См.также** [PopupMenu::implicitHeight](#implicitHeight-prop), [PopupMenu::contentHeight](#contentHeight-prop)
```qml { #implicitWidth-prop }
implicitWidth : qreal
```
Данное свойство содержит ширину компонента, вычисляемую с учетом местоположения
PopupMenu на экране.

**См.также** [PopupMenu::preferredWidth](#preferredWidth-prop), [PopupMenu::contentWidth](#contentWidth-prop)
```qml { #implicitHeight-prop }
implicitHeight : qreal
```
Данное свойство содержит высоту компонента, вычисляемую с учетом местоположения
PopupMenu на экране.

**См.также** [PopupMenu::preferredHeight](#preferredHeight-prop), [PopupMenu::contentHeight](#contentHeight-prop)
```qml { #contentWidth-prop }
contentWidth : qreal
```
Данное свойство содержит ширину контента на текущей странице в PopupMenu.

**Примечание.** Не рекомендуется менять данное значение, оно расчитывается автоматически.

**См.также** [PopupMenu::preferredWidth](#preferredWidth-prop), [PopupMenu::implicitWidth](#implicitWidth-prop)
```qml { #contentHeight-prop }
contentHeight : qreal
```
Данное свойство содержит высоту контента на текущей странице в PopupMenu

**Примечание.** Не рекомендуется менять данное значение, оно расчитывается автоматически.

**См.также** [PopupMenu::preferredHeight](#preferredHeight-prop), [PopupMenu::implicitHeight](#implicitHeight-prop)
```qml { #progress-prop }
progress : qreal
```
Данное свойство отражает текущий прогресс анимации открытия или закрытия PopupMenu.
Значение свойства изменяется в пределах от 0 до 1.
Если [progress](#progress)равен 0, значит меню полностью закрыто, если [progress](#progress)равен 1, значит меню
полностью открыто.
Данное свойство можно использовать для привязки внешних анимаций к анимации открытия
и скрытия PopupMenu, например для произвольного эффекта скрытия контента приложения
и акцентирования внимания на PopupMenu.

```qml

    import Sailfish.Silica 1.0
    import Aurora.Controls 1.0

    Page {
        Label {
            anchors {
                bottom: button.top
                bottomMargin: Theme.paddingLarge
                horizontalCenter: button.horizontalCenter
            }

            text: "Some Application content"
            // change opacity from 1.0 to Theme.opacityLow with popup.progress
            opacity: 1.0 - (1.0 - Theme.opacityLow) * popup.progress
        }

        Button {
            id: button
            onClicked: popup.open(button)
            anchors.centerIn: parent
        }

        PopupMenu {
            id: popup

            PopupMenuItem { text: "Item 1" }
            PopupMenuItem { text: "Item 2" }
            PopupMenuItem { text: "Item 3" }
        }
    }
    
```

```qml { #opened-prop }
opened : bool
```
Что это?
Данное свойство отражает состояние PopupMenu: true когда PopupMenu полностью завершило анимацию
открытия и отображено на экране ([progress](#progress)равен 1) и false в противном случае ([progress](#progress)меньше 1).

**См.также** [PopupMenu::progress](#progress-prop)
```qml { #contentItem-prop }
contentItem : Item
```
Данное свойство содержит компонент где находится весь контент PopupMenu.

**Примечание.** Не рекомендуется как либо модифицировать данный компонент или подменять его.

**См.также** [PopupMenu::backgroundItem](#backgroundItem-prop)
```qml { #backgroundItem-prop }
backgroundItem : Item
```
Данное свойство содержит компонент для отображения фона PopupMenu.

**Примечание.** Не рекомендуется как либо модифицировать данный компонент или подменять его.

**См.также** [PopupMenu::contentItem](#contentItem-prop)
```qml { #items-prop }
items : list<Item>
```
Данный компонент содержит список всех дочерних элементов базовой страницы
в PopupMenu.

**См.также** 
```qml { #headerText-prop }
headerText : string
```
Данное свойство используется для размещения текста в заголовке PopupMenu.
Если текст не задан, то заголовок не будет отображаться.

**См.также** [PopupMenu::headerBackground](#headerBackground-prop)
```qml { #headerBackground-prop }
headerBackground : enumeration
```
Тип заднего фона заголовка PopupMenu.

\list
\li PopupMenuHeader.NoBackground (default) - без заднего фона
\li PopupMenuHeader.SolidBackground - заливка заднего фона цветом,
сгенерированным из системной темы.
\endlist

**См.также** [PopupMenu::headerText](#headerText-prop)

## Описание сигналов { #описание-сигналов } 
```qml { #aboutToHide-method }
aboutToHide()
```
Данный сигнал испускается вначале анимации закрытия PopupMenu при вызове
метода [close](#close)).

**См.также** 
```qml { #closed-method }
closed()
```
Данный сигнал испускается после завершения анимации закрытия PopupMenu при
вызове метода [close](#close)).

**См.также** 
```qml { #aboutToShow-method }
aboutToShow()
```
Данный сигнал испускается вначале анимации открытия PopupMenu при вызове
метода [open](#open)baseItem).

**См.также** 
```qml { #opened-prop }
opened()
```
Данный сигнал испускается после завершения анимации открытия PopupMenu при
вызове метода [open](#open)baseItem).

**См.также**