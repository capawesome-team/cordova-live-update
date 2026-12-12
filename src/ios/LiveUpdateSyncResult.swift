import Foundation

@objc public class LiveUpdateSyncResult: NSObject, LiveUpdateResult {
    let customProperties: [String: Any]?
    let nextBundleId: String?

    init(customProperties: [String: Any]?, nextBundleId: String?) {
        self.customProperties = customProperties
        self.nextBundleId = nextBundleId
    }

    public func toJSObject() -> [String: Any] {
        var result: [String: Any] = [:]
        if let customProperties = customProperties {
            result["customProperties"] = customProperties
        }
        result["nextBundleId"] = nextBundleId == nil ? NSNull() : nextBundleId
        return result
    }
}
