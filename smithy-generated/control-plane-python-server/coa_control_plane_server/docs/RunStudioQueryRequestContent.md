# RunStudioQueryRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**language** | [**StudioQueryLanguage**](StudioQueryLanguage.md) |  | 
**target** | [**StudioQueryTarget**](StudioQueryTarget.md) |  | 
**query** | **str** | The query (at most 20,000 characters). | 

## Example

```python
from coa_control_plane_server.models.run_studio_query_request_content import RunStudioQueryRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of RunStudioQueryRequestContent from a JSON string
run_studio_query_request_content_instance = RunStudioQueryRequestContent.from_json(json)
# print the JSON string representation of the object
print(RunStudioQueryRequestContent.to_json())

# convert the object into a dict
run_studio_query_request_content_dict = run_studio_query_request_content_instance.to_dict()
# create an instance of RunStudioQueryRequestContent from a dict
run_studio_query_request_content_from_dict = RunStudioQueryRequestContent.from_dict(run_studio_query_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


