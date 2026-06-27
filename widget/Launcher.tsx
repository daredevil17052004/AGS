import app from "ags/gtk4/app"
import { Astal, Gtk, Gdk } from "ags/gtk4"

export default function Launcher({ gdkmonitor }: { gdkmonitor: Gdk.Monitor }) {
    return (
        <window
            application={app}
            visible
            name="launcher"
            gdkmonitor={gdkmonitor}
            layer={Astal.Layer.OVERLAY}
            anchor={0}
            keymode={Astal.Keymode.EXCLUSIVE}
        >
            <box
                orientation={Gtk.Orientation.VERTICAL}
                cssClasses={["launcher"]}
                halign={Gtk.Align.CENTER}
                valign={Gtk.Align.CENTER}
            >
                <entry
                    placeholderText="Search applications..."
                    cssClasses={["search"]}
                />
                <label
                    label="Hello AGS Launcher"
                    cssClasses={["title"]}
                />
            </box>
        </window>
    )
}
