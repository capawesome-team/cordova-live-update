import Foundation

@objc public class LiveUpdateDownloadLatestBundleResult: NSObject, LiveUpdateResult {
    let bundleId: String?
    private let customProperties: [String: Any]?

    /// - Parameter bundle: The latest bundle on the device, or `nil` if there is no new bundle.
    init(bundle: LiveUpdateCreateCheckResponse.Bundle?) {
        self.bundleId = bundle?.id
        self.customProperties = bundle?.customProperties
    }

    public func toJSObject() -> [String: Any] {
        var result: [String: Any] = [:]
        result["bundleId"] = bundleId == nil ? NSNull() : bundleId
        if let customProperties = customProperties {
            result["customProperties"] = customProperties
        }
        return result
    }
}
