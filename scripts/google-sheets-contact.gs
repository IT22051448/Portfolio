var SHEET_ID = "1MnpaxyTBR9m3IEAXweW6GwcS0d9aflhKbJ084swGZCs";

function doPost(e) {
  try {
    var payload = getPayload(e);
    appendContactRow(payload);
    return textResponse("ok");
  } catch (error) {
    return textResponse("error: " + String(error));
  }
}

function doGet(e) {
  if (e && e.parameter && e.parameter.name) {
    try {
      appendContactRow(getPayload(e));
      return textResponse("ok");
    } catch (error) {
      return textResponse("error: " + String(error));
    }
  }

  return textResponse("Contact endpoint is running.");
}

function appendContactRow(payload) {
  var sheet = SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  sheet.appendRow([
    new Date(),
    payload.name || "",
    payload.email || "",
    payload.subject || "",
    payload.message || "",
  ]);
}

function getPayload(e) {
  if (
    e.parameter &&
    (e.parameter.name || e.parameter.email || e.parameter.message)
  ) {
    return {
      name: String(e.parameter.name || ""),
      email: String(e.parameter.email || ""),
      subject: String(e.parameter.subject || ""),
      message: String(e.parameter.message || ""),
    };
  }

  if (e.postData && e.postData.contents) {
    var contents = e.postData.contents;

    try {
      return JSON.parse(contents);
    } catch (jsonError) {
      var params = {};
      contents.split("&").forEach(function (part) {
        var pair = part.split("=");
        if (pair.length === 2) {
          params[decodeURIComponent(pair[0].replace(/\+/g, " "))] =
            decodeURIComponent(pair[1].replace(/\+/g, " "));
        }
      });
      if (params.name || params.email || params.message) {
        return params;
      }
    }
  }

  throw new Error("No form data received");
}

function textResponse(message) {
  return ContentService.createTextOutput(message).setMimeType(
    ContentService.MimeType.TEXT,
  );
}

/** Run once in the editor to grant spreadsheet permissions. */
function testAuthorization() {
  appendContactRow({
    name: "Test User",
    email: "test@example.com",
    subject: "Authorization test",
    message: "If you see this row, the script is authorized.",
  });
}
