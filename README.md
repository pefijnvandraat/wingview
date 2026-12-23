# WING Snapshot Viewer

Open `index.html` in a modern browser and choose an uncompressed WING or WING-Edit snapshot. The viewer works offline and reads the file on your device.

The diagram and searchable table show input patches (including alternate inputs), enabled channel, aux, bus and main sends, and output patches. They show configured connections, not whether audio is actually passing: mutes, fader levels, automatic source switching and processing are not evaluated. Effects, monitor and matrix direct-input routing are not included. Bus, main and matrix output patches use their stored source numbers and are shown separately, without mapping them to mix strips. Warnings indicate entries the viewer could not interpret.

The viewer expects a full JSON snapshot with audio engine input, output and channel routing. Partial snapshots and other formats may not be supported.

After loading a snapshot, open **Snapshot review and listening checks** below the diagram for offline, read-only prompts. It checks channel low-cut filters at 250 Hz or above, main input sources assigned to multiple channels, muted main input sources, and enabled pre-fader main sends. The 250 Hz threshold is a review prompt, not a recommended limit. Each item includes the saved setting, possible impact and a practical check; these choices can be intentional. The review notes missing or unreadable data and limits the displayed results to 100.

The review does not assess source mute for internal bus, main or matrix sources: their saved source numbers are not mapped to mixer controls. It reports these as unsupported checks, not missing snapshot data. It also does not assess alternate inputs, automatic switching, live levels, loudspeakers, effects, EQ, dynamics, mute groups or all routing and processing. It cannot determine operator intent, sound quality or safety, and it does not change the snapshot. The routing diagram remains a view of configured connections, not an indication of audible signal. WING source and send behavior is described in the [Behringer routing guide](https://docs.behringer.com/mixers/2.-sources-channels-buses-and-outputs) and [input-channel guide](https://docs.behringer.com/mixers/6.-channel-processing/6.1-input-channels); the snapshot field names correspond to the [WING OSC documentation](https://wing-docs.com/pdf/OSC_Documentation.pdf) and [WING OSC field reference](https://github.com/ldenman/studio-setup/blob/main/WING-OSC-REFERENCE.md).

The map automatically fits the available width. Use zoom or Actual size to inspect details, and scroll to see the rest of the map. Select a point in the network to focus its connected paths. Use the arrow keys to move between points and Enter or Space to select one. The controls zoom, rotate, enter or exit full screen, and reset the view to the fitted size. Searching filters the diagram and route table; both also reflect the selected paths.

Choose a view beside the file picker:

- **Routing network:** the original overview of configured connections.
- **Metro map:** connections are colored by source. Select a station to focus its paths; drag or scroll to pan.
- **Trace one signal:** choose a point and use the step slider to reveal upstream and downstream paths. Other connections remain visible but faded.
- **Mixing desk:** choose a strip to see its direct connections.
- **Routing matrix:** browse source and destination pages and select a numbered cell for connection details.
- **Orbit view:** direct connections surround the selected point. Select another point to recenter.
- **Flow animation:** play pulses over the connections, with speed, direction and connection-type controls. It starts paused, and animation is disabled when the browser requests reduced motion. Pulses illustrate configured routing, not live audio.
- **Force-directed graph:** drag points, pan, zoom and fit the graph. Select a point or use the keyboard-accessible point selector to highlight its immediate connections. Filter by point type, and choose whether to show all labels. Solid lines and dashed alternate-input lines are configured connections, not live audio. If the preferred fCoSE layout cannot run, the viewer reports that it is using the built-in CoSE layout instead.

Search applies to every view. The route table provides a text alternative. In the force-directed view it lists all matching connections; the point selector shows the selected point's direct connections. Zoom applies to diagram views; rotation applies to the original SVG maps. In full screen, open Routing controls and scroll to reach the controls.

The force-directed view includes local copies of Cytoscape.js 3.35.1, cytoscape-fcose 2.2.0, cose-base 2.2.0, and layout-base 2.0.1. Their MIT license notices are embedded in `index.html`; no library or snapshot data is loaded from the network.