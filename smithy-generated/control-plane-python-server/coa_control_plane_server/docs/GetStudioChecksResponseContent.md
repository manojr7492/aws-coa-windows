# GetStudioChecksResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | The revision checked. | 
**instant** | [**StudioInstantChecks**](StudioInstantChecks.md) |  | 
**structured** | [**StudioStructuredCheck**](StudioStructuredCheck.md) |  | 
**data** | [**StudioDataChecks**](StudioDataChecks.md) |  | 
**rules** | [**StudioRulesCheck**](StudioRulesCheck.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.get_studio_checks_response_content import GetStudioChecksResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetStudioChecksResponseContent from a JSON string
get_studio_checks_response_content_instance = GetStudioChecksResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetStudioChecksResponseContent.to_json())

# convert the object into a dict
get_studio_checks_response_content_dict = get_studio_checks_response_content_instance.to_dict()
# create an instance of GetStudioChecksResponseContent from a dict
get_studio_checks_response_content_from_dict = GetStudioChecksResponseContent.from_dict(get_studio_checks_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


