$(function () {

    // Utility function to log messages in UI
    function log(msg) {
        $("#log").append(msg + "\n");
    }

    let uploaderInstance;

    $("#fileUploader").dxFileUploader({

        // Name attribute sent to server (important for backend parsing)
        //If uploadMode is useForm then append [] at the end of name e.x. files[]
        name: "files",

        //URL of backend where files will be uploaded
        uploadUrl: "example.backend/upload",

        // Upload behavior:
        // "instantly" = auto upload
        // "useButtons" = manual upload (recommended for control)
        // "useForm" = standard form submit (no AJAX events)
        uploadMode: "useButtons",

        // Allow multiple file selection
        multiple: true,

        // Accepted MIME types (* = all)
        // If specific files should be allowed then they should be mentioned in the string comma separated e.x. ".pdf, .jpg"
        accept: "*",

        // Restrict file extensions
        allowedFileExtensions: [".jpg", ".png", ".pdf", ".txt"],

        // Minimum file size in bytes
        minFileSize: 100,

        // Maximum file size in bytes
        maxFileSize: 5000000,

        // Text for file selection button
        selectButtonText: "Select Files",

        // Text for upload button
        uploadButtonText: "Upload",

        // Message shown when file is ready
        readyToUploadMessage: "Ready to upload",

        // Message after successful upload
        uploadedMessage: "Upload success",

        // Message on failure
        uploadFailedMessage: "Upload failed",

        // Message when aborted
        uploadAbortedMessage: "Upload aborted",

        // Show file list UI
        showFileList: true,

        // Control visibility of component
        visible: true,

        // Disable uploader interaction
        disabled: false,

        // Makes component read-only
        readOnly: false,

        // Enable hover styling
        hoverStateEnabled: true,

        // Enable active (pressed) state
        activeStateEnabled: true,

        // Add custom HTML attributes to input element
        inputAttr: {
            id: "custom-file-input",
            class: "custom-input"
        },

        // HTTP method used for upload
        uploadMethod: "POST",

        // Custom headers sent with request
        uploadHeaders: {
            "X-Custom-Header": "DemoHeader"
        },

        // Extra data sent along with file
        uploadCustomData: {
            userId: 123,
            token: "abc123"
        },

        // Element used as drag & drop zone
        dropZone: "#dropZone",

        // Override default upload logic (advanced use)
        uploadFile: function (file, progressCallback) {
            log("Custom uploadFile: " + file.name);

            // Return null to fallback to default behavior
            return null;
        },

        // Chunk upload handler (used for large files)
        uploadChunk: function (file, uploadInfo) {
            log("Chunk upload: " + file.name);

            // uploadInfo contains chunkIndex, chunkBlob, etc.
        },

        // Override abort logic for upload
        abortUpload: function (file, uploadInfo) {
            log("Abort called for: " + file.name);

            // Resolve promise to confirm abort
            return $.Deferred().resolve();
        },

        // Fires when component is initialized
        onInitialized: function (e) {
            uploaderInstance = e.component;
            log("Initialized");
        },

        // Fires when UI is rendered
        onContentReady: function (e) {
            log("Content Ready");
        },

        // Fires before component is destroyed
        onDisposing: function (e) {
            log("Disposing");
        },

        // Fires when selected files change
        onValueChanged: function (e) {
            log("Value Changed: " + e.value.length + " files selected");
        },

        // Fires when upload starts for a file
        onUploadStarted: function (e) {
            log("Upload Started: " + e.file.name);
        },

        // Fires continuously during upload progress
        onProgress: function (e) {
            log(`Progress: ${e.file.name} - ${Math.round(e.bytesLoaded / e.bytesTotal * 100)}%`);
        },

        // Fires when a file is successfully uploaded
        onUploaded: function (e) {
            log("Uploaded: " + e.file.name);
        },

        // Fires after all files uploaded
        onFilesUploaded: function (e) {
            log("All files uploaded");
        },

        // Fires when upload fails
        onUploadError: function (e) {
            log("Upload Error: " + e.file.name);
        },

        // Fires when upload is aborted
        onUploadAborted: function (e) {
            log("Upload Aborted: " + e.file.name);
        },

        // Modify request before sending to server
        onBeforeSend: function (e) {
            log("Before Send: " + e.file.name);

            // Example: Add auth token dynamically
            e.request.setRequestHeader("Authorization", "Bearer token");
        },

        // Fires whenever any option changes dynamically
        onOptionChanged: function (e) {
            log(`Option Changed: ${e.name}`);
        },

        // Fires when dragged file enters drop zone
        onDropZoneEnter: function (e) {
            $("#dropZone").addClass("active");
            log("DropZone Enter");
        },

        // Fires when dragged file leaves drop zone
        onDropZoneLeave: function (e) {
            $("#dropZone").removeClass("active");
            log("DropZone Leave");
        }
    });

    // Reset uploader and clear logs
    $("#resetBtn").click(function () {
        uploaderInstance.reset();
        $("#log").empty();
    });

});