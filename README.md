# WING Snapshot Viewer

Open `index.html` in a modern browser and choose an uncompressed WING or WING-Edit snapshot. The viewer works offline and reads the file on your device.

The diagram and searchable table show input patches (including alternate inputs), enabled channel, aux, bus and main sends, and output patches. They show configured connections, not whether audio is actually passing: mutes, fader levels, automatic source switching and processing are not evaluated. Effects, monitor and matrix direct-input routing are not included. Bus, main and matrix output patches use their stored source numbers and are shown separately, without mapping them to mix strips. Warnings indicate entries the viewer could not interpret.

The viewer expects a full JSON snapshot with audio engine input, output and channel routing. Partial snapshots and other formats may not be supported.

The map automatically fits the available width. Use zoom or Actual size to inspect details, and scroll to see the rest of the map. Select a point in the network to focus its connected paths. Use the arrow keys to move between points and Enter or Space to select one. The controls zoom, rotate, enter or exit full screen, and reset the view to the fitted size. Searching filters the diagram and route table; both also reflect the selected paths.