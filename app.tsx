import app from "ags/gtk4/app"
import { createBinding } from "ags"
import { For, This } from "ags"
import style from "./style.scss"
import Launcher from "./widget/Launcher"

app.start({
    css: style,
    main() {
        const monitors = createBinding(app, "monitors")

        return (
            <For each={monitors}>
                {(monitor) => (
                    <This this={app}>
                        <Launcher gdkmonitor={monitor} />
                    </This>
                )}
            </For>
        )
    },
})
