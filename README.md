# WING Snapshot Viewer

Open `index.html` in a modern browser and choose an uncompressed WING or WING-Edit snapshot. The viewer works offline and reads the file on your device.

The diagram and searchable table show input patches (including alternate inputs), enabled channel, aux, bus and main sends, and output patches. They show configured connections, not whether audio is actually passing: mutes, fader levels, automatic source switching and processing are not evaluated. Effects, monitor and matrix direct-input routing are not included. Bus, main and matrix output patches use their stored source numbers and are shown separately, without mapping them to mix strips. Warnings indicate entries the viewer could not interpret.

The viewer expects a full JSON snapshot with audio engine input, output and channel routing. Partial snapshots and other formats may not be supported.

The map automatically fits the available width. Use zoom or Actual size to inspect details, and scroll to see the rest of the map. Select a point in the network to focus its connected paths. Use the arrow keys to move between points and Enter or Space to select one. The controls zoom, rotate, enter or exit full screen, and reset the view to the fitted size. Searching filters the diagram and route table; both also reflect the selected paths.

Choose a view beside the file picker:

- **Routing network:** the original overview of configured connections.
- **Metro map:** connections are colored by source. Select a station to focus its paths; drag or scroll to pan.
- **Trace one signal:** choose a point and use the step slider to reveal upstream and downstream paths. Other connections remain visible but faded.
- **Mixing desk:** choose a strip to see its direct connections.
- **Routing matrix:** browse source and destination pages and select a numbered cell for connection details.
- **Orbit view:** direct connections surround the selected point. Select another point to recenter.
- **Flow animation:** play pulses over the connections, with speed, direction and connection-type controls. It starts paused, and animation is disabled when the browser requests reduced motion. Pulses illustrate configured routing, not live audio.

Search applies to every view. The route table provides a text alternative, including the currently revealed trace steps or selected direct connections. Zoom and rotation apply to diagram views, and full screen is available in all views.