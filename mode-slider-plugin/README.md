# Work mode slider

A local DeepSeek Harness plugin that turns the work-mode picker into a horizontal slider, modelled after the track-and-labels layout in the reference image.

- On the new-session screen, the built-in preset roster is shown as stops on one track. The selected mode is marked by a blue hollow thumb.
- Drag the thumb or click anywhere on the track to move to a nearby stop; clicking a mode label switches directly. With keyboard focus on the track, use Left/Right, Up/Down, Home, or End.
- The same control replaces the preset chip in the composer toolbar for sessions whose preset is still selectable (for example, an imported conversation with no recorded preset).
- A refused switch (a busy session, a preset that cannot compose, or a disconnected Host) is reported below the slider. Modes that require disabled coding tools are hidden in the same way as in the built-in picker.

The plugin shadows only the two interactive preset seats at a lower priority than the shipped registrations. The built-in settings roster, the read-only preset label in a started session's header, and the Host registry are unchanged. Turn the plugin off in **Plugins** to restore the original dropdown.

No new tool or model access is added. Roster reads and preset selections use the existing `agentPresets` remote; nothing is sent anywhere else.
