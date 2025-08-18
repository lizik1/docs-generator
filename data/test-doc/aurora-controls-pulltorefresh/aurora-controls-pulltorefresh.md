# QML-тип PullToRefresh
Provides Pull-to-refresh gesture for Items. [Подробнее...](#details)

## Подробное описание { #details }
Pull-to-refresh is a user interface interaction in which the user touches the screen in an area of a
visual item whose content needs to be refreshed, pulls the touch point down beyond the refresh trigger
boundary and releases it to refresh the content of that item.

!["AppBar spacers examlple"](/files/aurora_controls_appbar_spacers.png)![{AppBar spacers examlple](/files/aurora_controls_{appbar_spacers.png)The item on which gesture is enabled is called \e RefreshContainer.

The refresh trigger boundary is determined by a distance of `30`millimeters down from the point at which
the gesture started. Releasing the touch point at or below this boundary initiates the refresh process,
which is indicated by a special refresh indicator item. Once the refresh process is complete, the user can
optionally be shown the resulting status of the refresh, such as whether refresh was successful or failed.