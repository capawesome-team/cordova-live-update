package io.capawesome.cordova.plugins.liveupdate.classes.results;

import androidx.annotation.Nullable;
import io.capawesome.cordova.plugins.liveupdate.interfaces.Result;
import org.json.JSONException;
import org.json.JSONObject;

public class SyncResult implements Result {

    @Nullable
    private final JSONObject customProperties;

    @Nullable
    private final String nextBundleId;

    public SyncResult(@Nullable JSONObject customProperties, @Nullable String nextBundleId) {
        this.customProperties = customProperties;
        this.nextBundleId = nextBundleId;
    }

    public JSONObject toJSObject() throws JSONException {
        JSONObject result = new JSONObject();
        if (customProperties != null) {
            result.put("customProperties", customProperties);
        }
        result.put("nextBundleId", nextBundleId == null ? JSONObject.NULL : nextBundleId);
        return result;
    }
}
