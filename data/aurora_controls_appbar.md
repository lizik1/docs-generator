# QML-тип AppBar

Стилизованный контейнер для организации навигации в приложениях. [Подробнее…](#details)

|   |   |
|---|---|
| Строка импорта: | import Aurora.Controls 1.0 |

* [Список всех членов, включая унаследованные](aurora_controls_appbar-members.md)

## Свойства {#properties}

* [background](#background-prop) : bool
* [content](#content-prop) : list\<Item\>
* [divider](#divider-prop) : bool
* [headerClickable](#headerClickable-prop) : bool
* [headerText](#headerText-prop) : string
* [iconContainer](#iconContainer-prop)
    -   [iconContainer.backgroundColor](#iconContainer.backgroundColor-prop) : color
    -   [iconContainer.radius](#iconContainer.radius-prop) : real
    -   [iconContainer.imageItem](#iconContainer.imageItem-prop) : Image
    -   [iconContainer.textItem](#iconContainer.textItem-prop) : Text
* [maximumHeaderWidth](#maximumHeaderWidth-prop) : real
* [minimumHeaderWidth](#minimumHeaderWidth-prop) : real
* [monochrome](#monochrome-prop) : bool
* [opened](#opened-prop) : bool
* [subHeaderText](#subHeaderText-prop) : string

## Сигналы {#signals}

* [headerClicked](#headerClicked-signal)()

## Методы {#methods}

* [close](#close-method)()
* [open](#open-method)()

## Подробное описание {#details}

AppBar — это стилизованный контейнер для организации навигации в
приложениях. AppBar состоит из [блока заголовка](#header-block), блока компонентов и [контекстной подсказки](#context-hint). Блок заголовка не является обязательным,
подробнее: [Блок заголовка](#header-block). Блок компонентов используется
для размещения элементов AppBar
([AppBarButton](aurora_controls_appbarbutton.md),
[AppBarSpacer](aurora_controls_appbarspacer.md),
[AppBarSearchField](aurora_controls_appbarsearchfield.md)), которые можно добавить в него. Следует
обратить внимание, что добавление компонентов других типов приводит к неопределённому поведению.
[Контекстная подсказка](#context-hint) используется, когда
соответствующие компоненты сфокусированы жестом вытягивания.

!["Схема AppBar"](/files/aurora_controls_appbar_scheme.png)

### Контекстная подсказка {#context-hint}

Для элемента AppBar может быть указано описание, которое будет
отображаться, когда элемент сфокусирован жестом вытягивания. Для его реализации в элементе нужно
указать свойству `context` желаемый текст.

Пример ниже демонстрирует AppBar, содержащий
[AppBarButton](aurora_controls_appbarbutton.md) с [контекстной подсказкой](#context-hint):

```qml
import Sailfish.Silica 1.0
import Aurora.Controls 1.0

Page {
    AppBar {
        AppBarSpacer {}

        AppBarButton {
            context: "Печать документа"

            icon.source: "image://theme/icon-m-print"
        }
    }
}
```

Когда кнопка сфокусирована жестом, под AppBar будет отображаться
плавающий прямоугольник с меткой «Печать документа».

### Позиционирование элементов {#controls-positioning}

Позиционирование компонентов в AppBar достигается с помощью
комбинации [AppBarSpacer](aurora_controls_appbarspacer.md) и других интерактивных компонентов. Всё
доступное пространство внутри AppBar делится поровну между всеми
экземплярами [AppBarSpacer](aurora_controls_appbarspacer.md). Все AppBarSpacer динамически меняют
свою ширину, чтобы заполнить доступное пространство, за исключением AppBarSpacer с определённым
[AppBarSpacer::fixedWidth](aurora_controls_appbarspacer.md#fixedWidth-prop).

!["Пример разделителей AppBar"](/files/aurora_controls_appbar_spacers.png)

### Блок заголовка {#header-block}

Блок заголовка состоит из [AppBar::iconContainer](#iconContainer-prop),
заголовка и подзаголовка. Например, блок заголовка может быть полезен для отображения заголовка
страницы или контакта с аватаром. Блок заголовка может быть кликабельным, а ширина блока может быть
ограничена [AppBar::maximumHeaderWidth](#maximumHeaderWidth-prop) и
[AppBar::minimumHeaderWidth](#minimumHeaderWidth-prop).

В приведенном ниже примере показан AppBar, содержащий значок, фон
значка и текст заголовка:

```qml
import Sailfish.Silica 1.0
import Aurora.Controls 1.0

Page {
    AppBar {
        headerText: "Текст заголовка"
        iconContainer.background: Theme.rgba(Theme.highlightColor, Theme.opacityHigh)
        iconContainer.imageItem.source: "image://theme/icon-splus-contact"
    }
}
```

!["Схематическое изображение блока заголовка"](/files/aurora_controls_appbar_header_block_scheme.png)

**См. также** [AppBarButton](aurora_controls_appbarbutton.md) и
[AppBarSpacer](aurora_controls_appbarspacer.md).

## Описание свойств {#описание-свойств}

```qml { #background-prop }
background : bool
```

Свойство определяет, включён ли фон AppBar. Если это свойство имеет
значение `true`, фон AppBar становится видимым. Значение
по умолчанию: `false`.

**См. также** [AppBar::monochrome](#monochrome-prop).

```qml { #content-prop }
[default] content : list<Item>
```

Свойство содержит список компонентов AppBar.

```qml { #divider-prop }
divider : bool
```

Свойство обеспечивает видимость нижней строки AppBar.

Значение по умолчанию: `true`.

```qml { #headerClickable-prop }
headerClickable : bool
```

Свойство определяет, является ли блок заголовка кликабельным. Когда это свойство равно `true`, цвет
текста заголовка и подзаголовка становится Theme.primary. Значение по умолчанию: false.

**См. также** [AppBar::headerClicked()](#headerClicked-signal).

```qml { #headerText-prop }
headerText : string
```

Свойство содержит текст заголовка.

| <span id="iconContainer-prop"></span>**Группа iconContainer** |
|---|
| <span id="iconContainer.backgroundColor-prop"></span>iconContainer.backgroundColor : color |
| <span id="iconContainer.radius-prop"></span>iconContainer.radius : real |
| <span id="iconContainer.imageItem-prop"></span>iconContainer.imageItem : [Image](https://doc.qt.io/archives/qt-5.6/qml-qtquick-image.html) |
| <span id="iconContainer.textItem-prop"></span>iconContainer.textItem : [Text](https://doc.qt.io/archives/qt-5.6/qml-qtquick-text.html) |

Группа iconContainer имеет несколько свойств для настройки специального контейнера перед текстом
заголовка. Размер контейнера — Theme.iconSizeMedium.

AppBar::iconContainer.backgroundColor содержит цвет фона блока iconContainer. Значение по умолчанию
— "transparent".

AppBar::iconContainer.radius содержит радиус фона контейнера. Значение по умолчанию —
Theme.iconSizeMedium / 2.

Свойство AppBar::iconContainer.imageItem (только для чтения) содержит элемент изображения,
центрированный в контейнере.

Свойство AppBar::iconContainer.textItem (только для чтения) содержит текстовый элемент с
предопределённым стилем, центрированный в контейнере.

```qml { #maximumHeaderWidth-prop }
maximumHeaderWidth : real
```

Свойство содержит максимальную ширину [блока заголовка](#header-block).
Содержимое [блока заголовка](#header-block), превышающее лимит, будет
обрезано.

**См. также** [AppBar::minimumHeaderWidth](#minimumHeaderWidth-prop).

```qml { #minimumHeaderWidth-prop }
minimumHeaderWidth : real
```

Свойство содержит минимальную ширину [блока заголовка](#header-block).
Если это свойство больше нуля и [блок заголовка](#header-block) имеет
видимое содержимое, ширина блока не будет меньше этого значения.

**Примечание.** Если [AppBar::headerClickable](#headerClickable-prop)
имеет значение true, то AppBar::minimumHeaderWidth не может быть меньше, чем Theme.iconSizeMedium.

**См. также** [AppBar::maximumHeaderWidth](#maximumHeaderWidth-prop).

```qml { #monochrome-prop }
monochrome : bool
```

Свойство определяет, является ли цвет фона AppBar монохромным. Если
это свойство имеет значение `true`, цвет фона AppBar становится
монохромным, в противном случае он окрашен.

**Примечание.** Это свойство вступает в силу только в том случае, если
[AppBar::background](#background-prop) имеет значение true. Значение
по умолчанию: `false`.

**См. также** [AppBar::background](#background-prop).

```qml { #opened-prop }
[read-only] opened : bool
```

Свойство определяет, открыт ли AppBar.

**См. также** [AppBar::open](#open-method) и
[AppBar::close](#close-method).

```qml { #subHeaderText-prop }
subHeaderText : string
```

Свойство содержит текст подзаголовка.

## Описание сигналов {#описание-сигналов}

```qml { #headerClicked-signal }
headerClicked()
```

Сигнал испускается при нажатии блока заголовка. Сигнал испускается только тогда, когда
[AppBar::headerClickable](#headerClickable-prop) имеет значение true.

**См. также** [AppBar::headerClickable](#headerClickable-prop) и
[MouseArea::clicked()](https://doc.qt.io/archives/qt-5.6/qml-qtquick-mousearea.html#clicked-signal).

## Описание методов {#описание-методов}

```qml { #close-method }
close()
```

Скрывает AppBar.

**Примечание:** функция не работает, если AppBar помещён в
[SplitView](aurora_controls_splitview.md) с несколькими видимыми страницами. При этом Appbar
всегда открыт.

```qml { #open-method }
open()
```

Показывает пользователю AppBar.

**Примечание:** функция не работает, если AppBar помещён в
[SplitView](aurora_controls_splitview.md) с несколькими видимыми страницами. При этом Appbar
всегда открыт.
