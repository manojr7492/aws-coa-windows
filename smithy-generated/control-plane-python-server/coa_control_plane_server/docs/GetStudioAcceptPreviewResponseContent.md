# GetStudioAcceptPreviewResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | Revision previewed. | 
**base_version** | **float** | Version the draft was built on. | [optional] 
**head_version** | **float** | Newest published version now. | [optional] 
**rebase_required** | **bool** | True when accept would answer 409 &#x60;RebaseRequired&#x60;. | 
**diff** | **object** | Added, removed and changed IRIs per kind compared with the base version. | 
**renamed** | [**List[StudioRename]**](StudioRename.md) | Classes and properties of the base version the draft renamed or merged away. | 
**breaking_metrics** | [**List[BreakingMetric]**](BreakingMetric.md) | Governed metrics linked to classes the draft removes. Empty for a caller whose grant declares &#x60;allowedMetrics&#x60;; see &#x60;breakingMetricsHidden&#x60;. | 
**breaking_metrics_hidden** | **bool** | True when the draft would break governed metrics that the caller&#39;s grant does not show; they are not in &#x60;breakingMetrics&#x60;, and no count is given. Absent otherwise. | [optional] 
**breaking_metrics_error_code** | **str** | The code of &#x60;breakingMetricsError&#x60;, &#x60;METRICS_UNCHECKED&#x60;; absent when the metrics were checked. | [optional] 
**breaking_metrics_error** | **str** | Fixed message (\&quot;Breaking metrics could not be checked; the graph database may be unreachable.\&quot;) when the metrics could not be checked, in which case &#x60;breakingMetrics&#x60; is empty; absent when they were. | [optional] 
**structured** | [**StudioStructuredCheck**](StudioStructuredCheck.md) |  | 
**questions** | [**StudioQuestionCoverage**](StudioQuestionCoverage.md) |  | 

## Example

```python
from coa_control_plane_server.models.get_studio_accept_preview_response_content import GetStudioAcceptPreviewResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetStudioAcceptPreviewResponseContent from a JSON string
get_studio_accept_preview_response_content_instance = GetStudioAcceptPreviewResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetStudioAcceptPreviewResponseContent.to_json())

# convert the object into a dict
get_studio_accept_preview_response_content_dict = get_studio_accept_preview_response_content_instance.to_dict()
# create an instance of GetStudioAcceptPreviewResponseContent from a dict
get_studio_accept_preview_response_content_from_dict = GetStudioAcceptPreviewResponseContent.from_dict(get_studio_accept_preview_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


